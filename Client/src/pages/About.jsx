import { useAuth } from "../Stores/auth-provider";
import "./home.css";
const About = () => {
  const { user } = useAuth();

  return (
    <section className="hero-section">
      <div className="img">
        <img src="./about.png" alt="hero image" height="350px" />
      </div>
      <div className="detali">
        {user && <h2 className="hero-user"> Welcome,{user?.username}</h2>}

        <h2 className="head-hero">We make your bussiness more effectively</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium,
          excepturi aliquam velit tempore voluptatibus tempora explicabo, ipsam
          debitis nesciunt vero quidem omnis magni facere molestias corporis
          porro? Recusandae, quaerat quo!
        </p>
      </div>
    </section>
  );
};

export default About;
