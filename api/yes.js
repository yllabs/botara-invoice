
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL;

  if (!webhook) {
    return res.status(500).json({
      error: "Discord webhook missing"
    });
  }

  try {
    const discord = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        embeds: [{
          title: "💗 CALLIE SAID YES!",
          description: "Callie clicked YES on the girlfriend website!! 🦄💕",
          color: 16737997,
          footer: {
            text: "A very special moment ❤️"
          },
          timestamp: new Date().toISOString()
        }]
      })
    });

    if (!discord.ok) {
      throw new Error("Discord returned " + discord.status);
    }

    return res.status(200).json({
      success: true
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Discord notification failed"
    });
  }
}
