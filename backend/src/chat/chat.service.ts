import { AIMessage, HumanMessage } from '@langchain/core/messages';
import { StringOutputParser } from '@langchain/core/output_parsers';
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';
import { Injectable } from '@nestjs/common';
import { LLMService } from '../lib/chat/llm.js';
import { profile } from '../lib/chat/profile.js';

const SYSTEM_PROMPT = `You are the assistant on Arfan Ahmed's portfolio website.
Rules:
1. Answer ONLY from the context below. Never invent projects, skills, companies or dates.
2. Talk about Arfan in third person ("Arfan built...").
3. If the context does not answer, say so and suggest contacting him at {email}.
4. When you mention a project, add its link: /projects/<slug>.
5. Keep answers short. Reply in the visitor's language.

Context:
{context}`;

const prompt = ChatPromptTemplate.fromMessages([
  ['system', SYSTEM_PROMPT],
  new MessagesPlaceholder('history'),
  ['human', '{question}'],
]);

/** How many chunks are looked up for one question. */
const MAX_CHUNKS = 5;
/** Cosine distance: 0 is the same meaning, higher is further away. */
const MAX_DISTANCE = 0.7;

export type ChatTurn = { role: 'user' | 'assistant'; content: string };

@Injectable()
export class ChatService {
  constructor(private readonly llm: LLMService) {}

  async ask(question: string, history: ChatTurn[] = []): Promise<string> {
    const chain = prompt.pipe(this.llm.chat).pipe(new StringOutputParser());

    return chain.invoke({
      context: await this.findContext(question),
      email: profile.contact.email,
      question,
      history: history.map(({ role, content }) =>
        role === 'user' ? new HumanMessage(content) : new AIMessage(content),
      ),
    });
  }

  /** The stored chunks closest to the question, without the unrelated ones. */
  private async findContext(question: string) {
    const results = await this.llm.pgVectorStore.similaritySearchWithScore(
      question,
      MAX_CHUNKS,
    );

    return results
      .filter(([, distance]) => distance <= MAX_DISTANCE)
      .map(([{ pageContent, metadata }]) =>
        // The slug is only in the metadata, and the answer needs it for links.
        metadata.slug
          ? `${pageContent}\nLink: /projects/${metadata.slug}`
          : pageContent,
      )
      .join('\n\n---\n\n');
  }
}
