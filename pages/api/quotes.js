// pages/api/quotes.js
const quotes = {
  motivation: [
    "The best way to get started is to quit talking and begin doing.",
    "Don’t let yesterday take up too much of today.",
    "It’s not whether you get knocked down, it’s whether you get up."
  ],
  funny: [
    "I'm not lazy, I'm just on energy-saving mode.",
    "I used to think I was indecisive, but now I'm not too sure.",
    "Life is short. Smile while you still have teeth."
  ],
  life: [
    "Life is what happens when you're busy making other plans.",
    "Difficulties in life are intended to make us better, not bitter.",
    "In the middle of every difficulty lies opportunity."
  ],
  success: [
    "Success is not in what you have, but who you are.",
    "Don’t be afraid to give up the good to go for the great.",
    "Success usually comes to those who are too busy to be looking for it."
  ]
};

export default function handler(req, res) {
  const { category } = req.query;

  if (category && quotes[category]) {
    const arr = quotes[category];
    const randomIndex = Math.floor(Math.random() * arr.length);
    return res.status(200).json({ quote: arr[randomIndex] });
  }

  // Default: pick from all categories
  const allQuotes = Object.values(quotes).flat();
  const randomIndex = Math.floor(Math.random() * allQuotes.length);
  res.status(200).json({ quote: allQuotes[randomIndex] });
}
