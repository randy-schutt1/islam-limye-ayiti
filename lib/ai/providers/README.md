# AI Providers — Phase 9 scaffold

This directory is intentionally empty. Phase 9 will define a provider-agnostic
abstraction for AI features (summarization, suggested follow-up questions,
adaptive learning-path recommendations).

## Planned shape

```ts
export interface Provider {
  readonly id: string;
  complete(opts: { prompt: string; system?: string; lang?: "ht" | "fr" | "en" }): Promise<string>;
  embed(input: string | string[]): Promise<number[][]>;
}
```

Concrete providers (Anthropic, OpenAI, etc.) live in sibling files and are
selected via `process.env.AI_PROVIDER`. Do not import this directory from any
non-AI feature until Phase 9 lands.
