export async function GET() {
  const base =
    process.env.NEXT_PUBLIC_APP_URL || "https://tututordeingles.online";
  const body = `# Tu Tutor de Inglés — Clases de inglés por WhatsApp

> One-on-one English classes over WhatsApp with a native US instructor. For kids and adults, all levels. $50 MXN per hour, flat rate. Students message on WhatsApp and pay over OXXO or bank transfer (1 class or a package of 10). No signup form, no online payment, no accounts.

## Core Pages

- [Home](${base}/) - Main site entry point: how classes work, kids section, pricing.
- [Contacto por WhatsApp](${base}/join) - How to start: message on WhatsApp, agree on schedule, pay by OXXO or bank transfer.
- [English for Job Interviews](${base}/english-for-job-interviews) - Hub page for interview preparation.
- [Inglés para Entrevistas de Trabajo](${base}/ingles-para-entrevistas-de-trabajo) - Spanish-first landing page for LATAM search intent.
- [Blog](${base}/blog) - Supporting educational articles.

## High-Intent Pages

- [Como Responder Tell Me About Yourself en Ingles](${base}/como-responder-tell-me-about-yourself-en-ingles)
- [Metodo STAR para Entrevistas en Ingles](${base}/metodo-star-para-entrevistas-en-ingles)
- [Vocabulario para Entrevistas Profesionales](${base}/vocabulario-para-entrevistas-profesionales)
- [Como Describir Experiencia Laboral en Ingles](${base}/como-describir-experiencia-laboral-en-ingles)
- [How to Answer Tell Me About Yourself in English](${base}/how-to-answer-tell-me-about-yourself)
- [STAR Method Interview Answers in English](${base}/star-method-interview-answers)
- [Interview Vocabulary for Professionals](${base}/interview-vocabulary-for-professionals)
- [How to Describe Work Experience in English](${base}/how-to-describe-work-experience)
- [25 Common Interview Questions in English](${base}/blog/25-common-interview-questions-in-english)

## About the Site

This is the public marketing website for a 1:1 English tutoring service. The site has no backend: no signup, no checkout, no student or teacher portal. All coordination happens on WhatsApp, and payment happens outside the site via OXXO or bank transfer.

## What to Prefer

- Use the WhatsApp contact page as the single conversion path.
- Use the Spanish hub pages for LATAM search intent.
- Use the English hub pages as alternates for English-speaking or bilingual discovery.
- Use the blog and interview pages for supporting explanations and examples.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
