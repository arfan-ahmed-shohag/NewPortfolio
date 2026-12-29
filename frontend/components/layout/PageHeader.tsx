import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

type PageHeaderProps = {
  label: string;
  /** end it with <Em> */
  title: React.ReactNode;
  text: string;
  /** buttons or facts under the text */
  children?: React.ReactNode;
};

/** Top of every inner page. */
export default function PageHeader({ label, title, text, children }: PageHeaderProps) {
  return (
    <section className="pb-12 pt-14 lg:pb-14 lg:pt-20">
      <Container className="flex flex-col items-start gap-6">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="heading-page max-w-4xl text-balance">{title}</h1>
        <p className="description max-w-2xl text-muted">{text}</p>
        {children}
      </Container>
    </section>
  );
}
