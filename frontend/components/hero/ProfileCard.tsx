import Button from "@/components/ui/Button";

export default function ProfileCard({ className = "" }: { className?: string }) {
  return (
    <div className={`glass w-72 rounded-2xl p-4 sm:w-80 ${className}`}>
      <p className="text-[15px] leading-relaxed text-muted">
        I&apos;m{" "}
        <em className="font-serif text-[18px] not-italic text-foreground italic">
          Arfan Ahmed
        </em>
        , a developer who pairs clean frontends with scalable backends to ship
        real digital products.
      </p>
      <Button href="#projects" size="sm" className="mt-4 w-full">
        View Projects
      </Button>
    </div>
  );
}
