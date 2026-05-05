import OpenAI from "openai";

let requests = 0;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {

  // 🔴 NAJPIERW SPRAWDZAMY LIMIT
  if (requests >= 3) {
    console.log("🚫 LIMIT ZABLOKOWANY");
    return Response.json({
      result: "Limit wyczerpany. Kup dostęp."
    });
  }

  requests++;
  console.log("LICZBA REQUESTÓW:", requests);

  try {
    const { job } = await req.json();

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Zawód: ${job}. Opisz krótko ścieżkę i zarobki.`,
        },
      ],
    });

    const result = response.choices[0].message.content;

    return Response.json({ result });

  } catch (error) {
    console.error(error);
    return Response.json({ error: "Błąd API" }, { status: 500 });
  }
}