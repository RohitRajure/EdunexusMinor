import React from "react";
import { useNavigate } from "react-router-dom";
import "./Course.css";
import Navbar from "../../components/Navbar";

export default function Course() {
  const navigate = useNavigate();

  const courses = [
  {
    name: "Cloud Computing",
    desc: "Learn AWS, Azure, and Google Cloud fundamentals with real-world projects.",
    image: "https://cdn-icons-png.flaticon.com/512/4149/4149646.png",
    path: "/courses/cloud",
    video: "https://www.youtube.com/embed/2LaAJq1lB1Q",
  },
  {
    name: "Full Stack Development",
    desc: "Master MERN stack — MongoDB, Express, React, and Node.js.",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968322.png",
    path: "/courses/fullstack",
    video: "https://www.youtube.com/embed/ZxKM3DCV2kE",
  },
  {
    name: "Data Science",
    desc: "Analyze, visualize, and predict with Python, Pandas, and Machine Learning.",
    image: "https://cdn-icons-png.flaticon.com/512/2721/2721296.png",
    path: "/courses/datascience",
    video: "https://www.youtube.com/embed/X3paOmcrTjQ",
  },
  {
    name: "Python Programming",
    desc: "Start coding in Python — beginner friendly and industry standard.",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    path: "/courses/python",
    video: "https://www.youtube.com/embed/_uQrJ0TkZlc",
  },
  {
    name: "Java Programming",
    desc: "Learn OOPs, Spring Boot, and advanced backend development in Java.",
    image: "https://cdn-icons-png.flaticon.com/512/226/226777.png",
    path: "/courses/java",
    video: "https://www.youtube.com/embed/eIrMbAQSU34",
  },
  {
    name: "Artificial Intelligence",
    desc: "Explore intelligent systems, neural networks, and AI-powered automation.",
    image: "https://cdn-icons-png.flaticon.com/512/2103/2103832.png",
    path: "/courses/ai",
    video: "https://www.youtube.com/embed/JMUxmLyrhSk",
  },
  {
    name: "Machine Learning",
    desc: "Train ML models and work on predictive analytics using scikit-learn.",
    image: "https://cdn-icons-png.flaticon.com/512/4149/4149649.png",
    path: "/courses/ml",
    video: "https://www.youtube.com/embed/GwIo3gDZCVQ",
  },
  {
    name: "Aptitude & Reasoning",
    desc: "Sharpen your problem-solving and logical reasoning skills for exams.",
    image: "https://cdn-icons-png.flaticon.com/512/2920/2920570.png",
    path: "/courses/aptitude",
    video: "https://www.youtube.com/embed/K5yPCgdLrCk",
  },
  {
    name: "English Communication",
    desc: "Improve your vocabulary, grammar, and speaking confidence.",
    image: "https://cdn-icons-png.flaticon.com/512/2965/2965567.png",
    path: "/courses/english",
    video: "https://www.youtube.com/embed/DnWOFf1WxTs",
  },
  {
    name: "Data Structures & Algorithms",
    desc: "Learn essential DSA concepts and optimize your coding skills.",
    image: "https://cdn-icons-png.flaticon.com/512/1055/1055646.png",
    path: "/courses/dsa",
    video: "https://www.youtube.com/embed/8hly31xKli0",
  },
  {
    name: "Cybersecurity Basics",
    desc: "Understand the fundamentals of protecting digital assets and networks.",
    image: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
    path: "/courses/cybersecurity",
    video: "https://www.youtube.com/embed/inWWhr5tnEA",
  },
  {
    name: "Web Development",
    desc: "Build responsive websites using HTML, CSS, and JavaScript.",
    image: "https://cdn-icons-png.flaticon.com/512/919/919827.png",
    path: "/courses/webdev",
    video: "https://www.youtube.com/embed/PlxWf493en4",
  },
  {
    name: "Android App Development",
    desc: "Create mobile apps using Kotlin and Android Studio.",
    image: "https://cdn-icons-png.flaticon.com/512/888/888857.png",
    path: "/courses/android",
    video: "https://www.youtube.com/embed/fis26HvvDII",
  },
  {
    name: "Cloud Security",
    desc: "Learn security best practices for cloud platforms like AWS and Azure.",
    image: "https://cdn-icons-png.flaticon.com/512/2910/2910766.png",
    path: "/courses/cloudsecurity",
    video: "https://www.youtube.com/embed/Ijkvx1u0w6o",
  },
  {
    name: "AI & ML in Finance",
    desc: "Apply AI and Machine Learning techniques to financial data analysis.",
    image: "https://cdn-icons-png.flaticon.com/512/3083/3083981.png",
    path: "/courses/financeai",
    video: "https://www.youtube.com/embed/7eh4d6sabA0",
  },
  {
    name: "Soft Skills & Interview Prep",
    desc: "Enhance your personality, communication, and interview readiness.",
    image: "https://cdn-icons-png.flaticon.com/512/2910/2910762.png",
    path: "/courses/softskills",
    video: "https://www.youtube.com/embed/2a7tQ9L9K8M",
  },
  {
    name: "Big Data Analytics",
    desc: "Work with Hadoop, Spark, and real-time data processing frameworks.",
    image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
    path: "/courses/bigdata",
    video: "https://www.youtube.com/embed/9s-vSeWej1U",
  },
  {
    name: "Blockchain Development",
    desc: "Learn to build decentralized apps and smart contracts on Ethereum and other blockchains.",
    image: "https://cdn-icons-png.flaticon.com/512/873/873120.png",
    path: "/courses/blockchain",
    video: "https://www.youtube.com/embed/SSo_EIwHSd4",
  },
  {
    name: "DevOps & CI/CD",
    desc: "Master CI/CD pipelines with Docker, Jenkins, and Kubernetes.",
    image: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png",
    path: "/courses/devops",
    video: "https://www.youtube.com/embed/0yWAtQ6wYNM",
  },
  {
    name: "UI/UX Design",
    desc: "Design engaging interfaces using Figma and Adobe XD.",
    image: "https://cdn-icons-png.flaticon.com/512/2910/2910761.png",
    path: "/courses/uiux",
    video: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
  },
  {
    name: "Ethical Hacking",
    desc: "Learn penetration testing and ethical hacking techniques.",
    image: "https://cdn-icons-png.flaticon.com/512/2910/2910757.png",
    path: "/courses/ethicalhacking",
    video: "https://www.youtube.com/embed/3Kq1MIfTWCE",
  },
  {
    name: "Competitive Programming",
    desc: "Enhance coding speed and contest problem-solving skills.",
    image: "https://cdn-icons-png.flaticon.com/512/3595/3595456.png",
    path: "/courses/competitiveprogramming",
    video: "https://www.youtube.com/embed/xAeiXy8-9Y8",
  },
  {
    name: "Internet of Things (IoT)",
    desc: "Build smart devices using Arduino and Raspberry Pi.",
    image: "https://cdn-icons-png.flaticon.com/512/2983/2983832.png",
    path: "/courses/iot",
    video: "https://www.youtube.com/embed/LlhmzVL5bm8",
  },
  {
    name: "Game Development",
    desc: "Create games using Unity and Unreal Engine.",
    image: "https://cdn-icons-png.flaticon.com/512/888/888841.png",
    path: "/courses/gamedev",
    video: "https://www.youtube.com/embed/gB1F9G0JXOo",
  },
  {
    name: "Quantum Computing",
    desc: "Explore quantum algorithms and next-gen computing.",
    image: "https://cdn-icons-png.flaticon.com/512/4062/4062361.png",
    path: "/courses/quantum",
    video: "https://www.youtube.com/embed/QuR969uMICM",
  },
];



  return (
    <>
      <section className="courses-section">
        <h1 className="course-heading">Explore Courses 🚀</h1>

        <div className="course-grid">
          {courses.map((course, index) => (
            <div
              key={index}
              className="course-card"
              onClick={() =>
                navigate(course.path, { state: course })
              }

            >
              <img src={course.image} alt={course.name} className="course-img" />
              <div className="course-info">
                <h3>{course.name}</h3>
                <p>{course.desc}</p>
                <button className="enroll-btn">Explore →</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
