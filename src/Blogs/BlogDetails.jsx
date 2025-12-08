import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";

const blogsData = [
  {
    id: 1,
    title: "How to Stay Productive Every Day",
    desc: "Learn daily productivity habits that actually work.",
    category: "Productivity",
    content: `
Staying productive is not about working more — it’s about working smart. 
Here are some habits to help you stay productive daily:

1. Start your day with a clear plan.
2. Prioritize your top 3 tasks (MITs).
3. Avoid multitasking — focus on one task at a time.
4. Use the Pomodoro Technique to control your time.
5. Remove distractions: silence notifications.
6. Take breaks, walk, hydrate your mind.

Remember: consistency beats intensity. Small habits every day create massive results.
    `
  },
  {
    id: 2,
    title: "Best Study Techniques for Students",
    desc: "Top methods to score higher with less effort.",
    category: "Study Tips",
    content: `
Studying smart is more important than studying long hours. 
Try these scientifically proven methods:

• Active Recall — test yourself instead of reading repeatedly.
• Spaced Repetition — revise in intervals, not all at once.
• Blurting Method — close the book and write whatever you remember.
• Feynman Technique — explain concepts in simple words.
• Teach someone else — it sharpens your understanding.

These techniques improve memory retention and reduce exam stress.
    `
  },
  {
    id: 3,
    title: "Why Task Management Improves Your Life",
    desc: "To-do lists can transform your workflow.",
    category: "Lifestyle",
    content: `
Task Management helps you stay organized, reduce stress, and boost clarity.
Here’s how:

1. You stop overthinking and start executing.
2. You always know what to do next.
3. You save time because everything is structured.
4. You reduce mental load and decision fatigue.
5. You track progress which motivates you.

A simple to-do list can change your entire lifestyle.
    `
  },
  {
    id: 4,
    title: "How to Build Strong Focus",
    desc: "Simple ways to train your mind for deep focus.",
    category: "Focus",
    content: `
Focus is a skill you can train like a muscle.

Try these methods:

• Remove all distractions from your workspace.
• Start with 10 minutes of deep work and increase slowly.
• Use noise-free environments or focus music.
• Reduce screen time before starting tasks.
• Practice meditation daily — 5 minutes is enough.
• Don’t switch tasks until the timer ends.

Your mind becomes sharper when you train it consistently.
    `
  },
  {
    id: 5,
    title: "Morning Routines That Boost Productivity",
    desc: "A perfect morning = a perfect day.",
    category: "Routine",
    content: `
A powerful morning routine sets the tone for the entire day.

Here’s a simple one:

1. Wake up and avoid your phone for 30 minutes.
2. Drink a glass of water.
3. Stretch or walk for 5–10 minutes.
4. Write your goals for the day.
5. Choose one high-priority task to start immediately.
6. Eat a healthy breakfast.

Your morning energy decides your daily success.
    `
  },
  {
    id: 6,
    title: "Top Time Management Hacks",
    desc: "Powerful hacks that save hours daily.",
    category: "Time",
    content: `
Time management is not about controlling time — it's about controlling yourself.

Try these hacks:

• Use the 2-Minute Rule: If it takes less than 2 minutes, do it now.
• Batch similar tasks together to avoid switching.
• Use deadlines even for small tasks.
• Avoid perfectionism — done is better than perfect.
• Plan tomorrow before sleeping.

These hacks save hours every week.
    `
  },
  {
    id: 7,
    title: "How To Avoid Burnout",
    desc: "Protect your mental energy with smart habits.",
    category: "Mental Health",
    content: `
Burnout happens when you push yourself without recovery.

Prevent burnout with these steps:

• Take small breaks between tasks.
• Don’t overload your schedule — keep space to breathe.
• Sleep at least 7 hours.
• Avoid people who drain your energy.
• Spend time offline.
• Practice gratitude and mindfulness.
• Ask for help — it's totally okay.

A healthy mind performs better than a tired one.
    `
  }
];

function BlogDetail() {
  const { id } = useParams();
  const blogId = parseInt(id);

  const blog = blogsData.find((b) => b.id === blogId);

  // Scroll to top when the page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center">
        <h1 className="text-3xl font-bold text-red-500">Blog Not Found</h1>
        <Link to="/blogs">
          <button className="mt-5 px-6 py-3 border-2 border-black rounded-xl font-semibold hover:bg-black hover:text-white transition-all">
            Go Back
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-black">
      <span className="px-4 py-1 bg-gray-200 text-sm rounded-full">
        {blog.category}
      </span>

      <h1 className="text-4xl font-extrabold mt-4 mb-6">{blog.title}</h1>

      <p className="text-lg text-gray-700 mb-8">{blog.desc}</p>

      <div className="text-gray-800 leading-8 text-lg bg-white p-6 rounded-xl border-2 border-black shadow-md whitespace-pre-line">
        {blog.content}
      </div>

      <Link to="/blogs">
        <button className="mt-10 px-6 py-3 border-2 border-black rounded-xl font-bold bg-white text-black hover:bg-black hover:text-white transition-all">
          ← Back to Blogs
        </button>
      </Link>
    </div>
  );
}

export default BlogDetail;
