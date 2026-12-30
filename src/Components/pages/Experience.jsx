import React, { useState } from "react";
import "../pages/styling/Experience.css";
import { IoLogoYoutube } from "react-icons/io";
function BlogCard({ item, theme }) {
  const [isMore, setIsMore] = useState(false);
  const hiddencontent =
    item.more || item.para || item.first || item.today || item.story;
  return (
    <div className={`experience-card ${theme}`}>
      <h1>{item.title}</h1>
      <p>{item.paragraph}</p>

      {isMore && (
        <div className="experience-more-content">
          {item.more && <p>{item.more}</p>}
          {item.para && <p>{item.para}</p>}
          {item.first && <p>{item.first}</p>}
          {item.today && <p>{item.today}</p>}
          {item.story && <p>{item.story}</p>}
        </div>
      )}
      <div className="experience-action">
        {hiddencontent && (
          <button
            className="experience-readmore"
            onClick={() => setIsMore(!isMore)}
          >
            {isMore ? "Read Less" : "Read More"}
          </button>
        )}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className={`experience-link ${theme}`}
          >
            Watch Vlog
          </a>
        )}
      </div>
    </div>
  );
}
function Experience({ theme }) {
  const blog = [
    {
      id: 1,
      title: "My Experience – First Day of School",
      paragraph:
        "When I first stepped into Aptech, I had only one thing in mind: Cyber Security. I thought that was going to be my path. But on that very first day, something changed.",
      more: "The counselors advised me to study Software Engineering instead. Their words were clear — “With software engineering, you’re using one stone to kill two birds. You’ll not only understand coding and software development but also build a strong foundation that connects to other fields like cyber security.",
      para: "To be honest, at that time I didn’t know anything about coding. In fact, I hated it. The thought of programming felt intimidating, confusing, and far from what I imagined myself doing. But deep inside, I also knew I didn’t have many options. So I accepted the challenge.",
      first:
        "That first step was filled with doubts, but also with a small spark of curiosity. Even though I wasn’t passionate about coding then, I told myself: “Maybe if I keep going, I’ll grow into it. Maybe this is where I’ll discover my true passion.",
      today:
        "Today, I’m still on that journey. I’m learning, experimenting, and trying to see where my interests truly lie. But one thing is certain: I want Software Engineering to be more than just a course I study — I want it to become something I am passionate about, something I can build my future on.",
      story:
        "This is just the beginning of my story. The first day might have been full of doubts, but it also marked the start of my transformation — from someone who once hated coding, to someone who is determined to make it part of their identity.",
      link: "https://youtu.be/UidUc7Mp88A?si=3eJXnB-i4BApC81J",
    },
    {
      id: 2,
      title: "Second Day of School Experience",
      paragraph:
        "On my second day at Aptech, I was introduced to HTML. At first, I was surprised and said to myself, “Damn, coding is actually simple!”",
      more: "The way the teacher came down to my level and explained everything really made me happy. He took his time, broke things down step by step, and made sure everyone understood. I felt like coding wasn’t as scary as I thought—it actually seemed easy and fun.",
      para: "That day, we were given a task in class to practice what we learned. At Aptech, they always emphasize practice, so after the lesson we had to work on exercises. My task was to create a table in HTML and apply what I had just been taught..",
      first:
        "Working on the table task gave me confidence. I realized that learning coding is not just about listening but also about practicing a lot. That made me even more excited to continue this journey.",
    },
    {
      id: 3,
      title: "My Next Days of Learning Experience",
      paragraph:
        "After learning the basics of HTML, we moved on to Flexbox and CSS Grid. That was when things got tough for me. Honestly, I felt like “No oo, maybe coding is not for me.”",
      more: "We were given a task on flex and grid, and I just couldn’t do it. It was very hard, and when I got home, I even cried because I felt so sad and frustrated. My mom had to call my teacher to ask him to help me more.",
      para: "One of my biggest struggles was that I don’t like asking questions in class. I always swallow my confusion because I don’t want the teacher to think I’m dumb. In school I was very quiet, and to add to that, I was the only girl in my set.",
      first:
        "The next day, when my classmates did the task well, I was shocked. I had to ask them to send me their code because I didn’t want to be called out in class. But then, the teacher gave us new classwork on flex and grid. This time, he gave everyone different tasks, so there was no way to copy. I thought I was finished—but surprisingly, I did the classwork well, even without understanding everything. That gave me some confidence.",
      today:
        "I decided it was time to sit up and put in more effort. At home, I went to YouTube to learn Grid. I wish I could share the name of the YouTuber, but I lost it. What I remember is that he explained Grid with just one simple word that finally made everything click for me. From there, I kept practicing Grid until I got really good at it.",
      story:
        "Flexbox, on the other hand, still took me more time to learn. But with consistency, practice, and patience, I eventually understood it too What I realized is: coding is not about rushing. It takes time to grab concepts, but once you keep practicing, you’ll get it.",
    },
    {
      id: 4,
      title: "My JavaScript Experience",
      paragraph:
        "In the next three days, we moved into JavaScript. This time, a new teacher was assigned to us. He focused mostly on algorithms and arrays, and the lessons were packed with exercises.",
      more: "To be honest, I won’t rate my algorithm knowledge as strong yet—it’s still very little. But I’m trying to teach myself how to solve problems step by step because I’ve heard that algorithms are the backbone of what every software engineering student should understand.",
      para: "Even though it was tough, I enjoyed the challenge. The more I practiced arrays and simple algorithms, the more I started to see how JavaScript could make web pages come alive, unlike HTML and CSS which are mostly about structure and design.",
      first: "I realized something important here:",
      today:
        "Algorithms are not about memorizing answers—they’re about practicing different problems until your brain gets used to thinking logically.",
      story:
        "So I kept practicing and told myself: “I might not be there yet, but with consistency, I’ll get better.",
    },
    {
      id: 5,
      title: "My Experience with ReactJS, MongoDB, and SQL",
      paragraph:
        "In the following weeks, I was introduced to ReactJS. At first, it was a bit confusing and felt like a long process compared to HTML and CSS. React requires you to import and install many dependencies before getting started, and honestly, that was frustrating for me.",
      more: "But over time, I got used to it. The more I practiced, the more I saw how cool and powerful React is—it allows you to build dynamic and interactive websites in ways that HTML and CSS alone cannot.",
      para: "After React, we moved on to databases. I first learned MongoDB, which I found really interesting because it stores data in a very flexible way. Then we touched on SQL, which also made sense to me.",
      first: "I realized something important here:",
      today:
        "To make sure we understood MongoDB well, our instructor told us we would have an exam. I practiced a lot, especially on the areas I struggled with. On exam day, I answered 3 out of 4 questions. I wanted to finish all, but time was limited, so I couldn’t. Still, I was proud that I understood the questions and was able to solve most of them.",
    },
    {
      id: 6,
      title: "My Encouragement to Myself and also for you",
      paragraph:
        "Looking back, I’ve realized that growth is not about getting everything perfect at once—it’s about showing up, learning, and improving step by step. From HTML to React, from crying over Flexbox to solving MongoDB questions in an exam, I’ve come a long way.",
      more: "I may not know everything yet, but I know this:",
      para: "With consistency, patience, and practice, I can learn anything.",
      first:
        "Every challenge I face today is preparing me for the developer I want to become tomorrow.:",
      today: "I’m proud of how far I’ve come, and I’ll keep pushing forward.",
      story:
        "Most importantly, I encourage myself to stay consistent, stay curious, and never give up—because software engineering is not just about writing code, it’s about learning how to learn.",
    },
    {
      id: 7,
      title: "Present Day",
      paragraph:
        "Currently, I am learning Java with Python, Django, flutter many more. So far, we’ve covered OOP (Object-Oriented Programming), arrays, strings, and more. I’ve even started building small projects, which I upload to my GitHub. One of them is my NavBar Project—you can check it out  ",
      more: "For now, Java has been pretty fine—I haven’t complained yet 😅. But sometimes I ask myself, “How will I remember everything I’ve learned and will still learn?”",
      para: "My Advice to Myself",
      first:
        "Practice > Theory → The best way to remember is by building projects, no matter how small. Every project forces you to recall and apply what you’ve learned.",
      today: "Always have a note, write down what you read or being taught.",
      story:
        "And Never Rush yourself to Learn it, take you Time and never give up, even if it is hard to apply, try your best.  well to be Continued",
    },
  ];
  return (
    <div className={`Experience-container ${theme}`}>
      {/* up */}
      <div className={`experience-content ${theme}`}>
        <h2> WELCOME TO MY EXPERIENCE </h2>
        <p className={`experienceText ${theme}`}>
          I created this page for my fellow students who want to learn how to
          code and want to know about people's experiences in Tech. Learn how I
          coped with studying coding, even though it wasn't what I liked at
          first. Follow my journey from my very first day of learning to where I
          am now, and get inspired to keep improving.
        </p>
        <h3 className={`youtubeText ${theme}`}>
          My Youtube channel
          <a
            href="https://youtube.com/@kinglisa10?si=noSf7wHWZXO2MpgW"
            target="_blank" // → opens in a new tab, so they don’t leave your site.
            rel="noopener noreferrer"
          >
            {" "}
            KingLisa10
            <IoLogoYoutube className={`experiance-tap ${theme}`} />
          </a>
        </h3>
      </div>
      <div className={`experience-grid-container ${theme}`}>
        {/* <div className="experience-grid"> */}
        {blog.map((item) => (
          <BlogCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Experience;
