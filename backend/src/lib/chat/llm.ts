import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { Injectable } from '@nestjs/common/decorators/core/index.js';
import { ConfigService } from '@nestjs/config';
import { PGVectorStore } from '@langchain/pgvector';
import pg from 'pg';

const openRouter = {baseURL: 'https://openrouter.ai/api/v1'}


@Injectable()
export class LLMService {
    readonly chat: ChatOpenAI;
    readonly embeddings: OpenAIEmbeddings;
    readonly pgVectorStore: PGVectorStore;

    constructor(config: ConfigService){
        this.chat = new ChatOpenAI({
            model: config.getOrThrow<string>('OPENROUTER_CHAT_MODEL'),
            apiKey: config.getOrThrow<string>('OPENROUTER_API_KEY'),
            temperature: 0.2,
            maxTokens: 400,
            configuration: openRouter,
        })

        this.embeddings = new OpenAIEmbeddings({
            model: process.env.OPENROUTER_EMBEDDING_MODEL,
            apiKey: process.env.OPENROUTER_API_KEY,
            configuration: openRouter,
        })

        this.pgVectorStore = new PGVectorStore(this.embeddings, {
            pool: new pg.Pool({connectionString: config.getOrThrow<string>('DATABASE_URL')}),
            tableName: 'knowledge_chunks',
            columns: {
                idColumnName: 'id',
                vectorColumnName: 'embedding',
                metadataColumnName: 'metadata',
                contentColumnName: 'content',
            },
            distanceStrategy: 'cosine',
        })
    }
}