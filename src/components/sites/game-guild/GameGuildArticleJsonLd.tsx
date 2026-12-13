type GameGuildArticleJsonLdProps = {
  data: Record<string, unknown>;
};

export function GameGuildArticleJsonLd({ data }: GameGuildArticleJsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}