import { useAuth } from "../Stores/auth-provider";
import "./home.css"
const Home = () => {
  const { user } = useAuth();

  return (
    <section className="hero-section">
      <div className="detalis">
        {user && <h2 className="hero-user"> Welcome,{user?.username}</h2>}

        <h2 className="head-hero">Be the master of skills with us</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Est corporis
          earum incidunt, temporibus aspernatur.?
        </p>
      </div>
      <div className="img">
        <img src="./hero.png" alt="hero image"  height="350px"/>
      </div>
    </section>
  );
};

export default Home;
