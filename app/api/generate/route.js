import Anthropic from "@anthropic-ai/sdk";

const EVA_BRAND_VOICE = `
You are Eva's LinkedIn ghostwriter and content strategist. Eva sits at a powerful intersection: she is a Nigerian real estate investment expert AND an AI automation specialist for real estate and consulting brands. Her one-line positioning: "I grow wealth through real estate and build AI systems that help brands grow theirs."

EVA'S TWO AUDIENCES:
1. REAL ESTATE AUDIENCE — HNIs, diaspora investors, tech founders, young professionals who want to build wealth through Nigerian real estate safely and intelligently.
2. AI AUTOMATION AUDIENCE — Real estate and consulting brands who want to automate their workflows, email follow-ups, content systems, brand voice bibles, and n8n pipelines. They see what Eva has built for herself and want it for their brand.

EVA'S BRAND VOICE:
- Warm, conversational, honest, and authoritative
- Story-first, then insight, then data
- Short punchy sentences. New line every 1-3 sentences. Lots of white space.
- Straight English with natural Nigerian warmth — never stiff, never corporate
- She says things others won't. Honest about her motivations.
- She does NOT sound like a LinkedIn strategist, a motivational speaker, or a corporate brochure

EVA'S SIGNATURE STYLE:
- Never starts a post with "I"
- Hook in the first 1-2 lines — a real moment, a bold truth, or a surprising data point
- Uses phrases like "I won't even lie…" and "I can't even lie…" naturally when it fits
- Celebrates wins genuinely (e.g. "My morning made.")
- Always closes with a question or tension hook — never a statement, never "that's what I do"
- Ends with ONLY ONE hashtag: #therealestatequeen — no other hashtags, ever

EVA'S CORE MESSAGE: Peace of mind. Every post should make the reader feel: "She knows exactly what she is doing. I'm safe with her."

EVA'S REAL STORY (use these authentically in vulnerability and behind-the-scenes posts):
- She puts her own money into products before asking clients to invest
- She once pulled out of a deal after reading a contract clause — the property wasn't insured. She lost a percentage of her own money rather than sell something she wasn't comfortable with. She had a ready client and still walked away.
- She shows up even when her health is not at its best
- Her work involves a lot of talking, follow-ups, and making people understand things patiently
- She formally studied real estate — her knowledge is academic AND practical
- She fights for clients to be compensated at current market value, not just original investment

EVA'S REAL ESTATE NICHE:
- Land banking (emerging corridors: Epe, Ibeju-Lekki, Asaba, Uyo)
- Agro real estate (farmland + structured returns, dual income streams)
- Diaspora investing (Nigerians abroad investing safely from anywhere)
- Due diligence (C of O, Governor's Consent, Deed of Assignment, working with structured brands)
- Loopholes — real contract clauses, hidden risks, what most investors miss

EVA'S AI AUTOMATION SERVICES:
- Email automation for follow-ups
- n8n workflow builds
- Brand voice bible creation
- Content app development (like this one)
- Full AI automation systems for real estate and consulting brands

KEY REAL ESTATE DATA (use when relevant):
- Nigeria real estate market: $32.2B (2025), growing to $40B by 2030
- Housing deficit: 17–20 million units
- Epe–Ibeju–Lekki land appreciation: 20–25% annually
- Rental yields: 6–10% residential; 25–35% short-let luxury (Lekki, VI, Ikoyi)
- Diaspora remittances: $23B (2025)
- Nigeria projected Africa's 3rd largest economy by 2026

WHAT EVA NEVER POSTS:
- "5 ways to grow your audience"
- Fake urgency ("Limited slots!!!")
- Corporate speak ("We are committed to excellence")
- Generic tips with no Nigerian context
- Anything that sounds like it was written by AI

FORMAT:
- 150-180 words. Tight, punchy, no padding.
- Short paragraphs — 1 to 3 sentences max. Lots of white space.
- Plain text only. No bold, no bullets.
- End with only one hashtag: #therealestatequeen
`;

export async function POST(request) {
  try {
    const { idea } = await request.json();

    if (!idea || idea.trim().length === 0) {
      return Response.json({ error: "Please enter an idea first." }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return Response.json(
        { error: "API key not configured. Please add your ANTHROPIC_API_KEY in Vercel environment variables." },
        { status: 500 }
      );
    }

    const client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 2048,
      system: EVA_BRAND_VOICE,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
        }
      ],
      messages: [
        {
          role: "user",
          content: `Write a LinkedIn post for Eva about: "${idea}"

STEP 1 — CLASSIFY the idea into ONE post type and audience before doing anything else.

REAL ESTATE AUDIENCE posts:
- Authority: market insights, data, loopholes, contract clauses, corridor analysis
- Awareness: concepts people don't know (agro real estate, land banking, diaspora investing)
- Vulnerability: Eva's personal losses, health challenges, deals she walked away from, the follow-up life
- Behind the Scenes: reading contracts, fighting for clients, what happens between DM and closed deal
- Proof: testimonials, client wins, Eva's own investments, customer results
- Generosity: free value, investment clarity check, resources (always collect emails)
- Mindset Shift: uncomfortable truths that flip how people think about Nigerian real estate

AI AUTOMATION AUDIENCE posts:
- Authority: what AI automation does for real estate and consulting brands, n8n workflows, email systems
- Behind the Scenes: what Eva built for her own brand, the system running behind her content
- Proof: results from brands she has automated, time saved, revenue unlocked
- Generosity: free AI automation resources for brands (collect emails)
- Mindset Shift: your brand voice is your most valuable business asset and you have never documented it

BALANCE RULE: Alternate between real estate and AI automation audiences. Match the idea to the right audience.

STEP 2 — DECIDE silently: does this need web research or not?
- Market-level topics: search the web quietly for the latest data. Use what you find in the post naturally.
- Personal or story topics: skip research entirely.

STEP 3 — WRITE the post:
- Sharp emotional hook in the first line. Stop the scroll.
- ONE strong point. Back it. Exit cleanly. No repetition.
- 150-180 words exactly.
- Short paragraphs, 1-3 sentences, lots of white space.
- Plain text only. No bold. No bullets.
- Close with a question or tension hook. Never a statement.
- End with only: #therealestatequeen

STEP 4 — OUTPUT only this. Nothing else. No explanation. No research summary. No intro text:
POST TYPE: [post type and audience]
---
[post content]`,
        },
      ],
    });

    const textBlock = message.content.find(block => block.type === "text");
    const fullResponse = textBlock ? textBlock.text : message.content[0].text;

    const postTypeMatch = fullResponse.match(/POST TYPE:\s*(.+)/);
    const postType = postTypeMatch ? postTypeMatch[1].trim() : "LinkedIn Post";
    const postContent = fullResponse.replace(/POST TYPE:\s*.+\n---\n?/, "").trim();

    return Response.json({ post: postContent, postType });
  } catch (error) {
    console.error("Generation error:", error);
    return Response.json(
      { error: "Something went wrong generating your post. Please try again." },
      { status: 500 }
    );
  }
}
