import Link from "next/link";
import styles from "../styles/index.module.css";
import ProblemPanel from "../components/project/view/pieces/ProblemPanel.tsx";

const Home: React.FC<{}> = ({}) => {
  const user = { userId: "a",
  email: "b",
  username: "c"};
    
    const problem = {
        author: "cosmicgenius",
        text: "What is 1+2+3?",
        time: 3,
        lastEdit: 1000,
        category: "Algebra",
        difficulty: 5,
        replies: [],
        tags: ["Unsolved"],
        title: "A Simple Addition Problem",
        votes: {"a": 1}
    };

  return (
    <div className={styles.container}>
      Home Page
      <div className={styles.linkContainer}>
        <div>
          <Link href="/signup">Signup</Link> (redirects to /project if you're
          logged in already)
        </div>
        <div>
          <Link href="/login">Login</Link> (redirects to /project if you're
          logged in already)
        </div>
        <div>
          <Link href="/project">Project</Link>
        </div>

        <ProblemPanel
          user={user}
          idx={1}
          problem={problem}
          categoryColors={{"Algebra": "ff0000"}}
          difficultyColors={{"0": "ffffff"}, {"100": "000000"}}
        >
        </ProblemPanel>
      </div>
    </div>
  );
};

export default Home;
