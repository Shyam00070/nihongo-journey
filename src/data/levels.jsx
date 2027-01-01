import Fuji from "../assets/Fujisanu.png";
import Sakura from "../assets/new.png";
import Torii from "../assets/toiri.png";
import Castle from "../assets/castle.png";
import Tokyo from "../assets/tokyo.png";

const levels = {
  N5: {
    title: "Beginner Japanese",
    description: "Your Japanese journey starts here.",
    image: Sakura,
    primary: "#B83A3A",
    light: "#FCE9E7",
    text: "日本語能力試験 N5",
    level: "N5",
    bg: "#FFF5F3",
  },

  N4: {
    title: "Elementary Japanese",
    description: "Build your foundation and understand more.",
    image: Fuji,
    primary: "#B87532",
    light: "#F6EDE1",
    text: "日本語能力試験 N4",
    level: "N4",
    bg: "#FFF8EF",
  },

  N3: {
    title: "Intermediate Japanese",
    description: "Take your Japanese to the next level.",
    image: Torii,
    primary: "#35658A",
    light: "#E8F0F6",
    text: "日本語能力試験 N3",
    level: "N3",
    bg: "#F2F7FA",
  },

  N2: {
    title: "Advanced Japanese",
    description:
      "Develop advanced Japanese skills and understand complex expressions.",
    image: Tokyo,
    primary: "#596B8C",
    light: "#E9EDF5",
    text: "日本語能力試験 N2",
    level: "N2",
    bg: "#F3F5FA",
  },

  N1: {
    title: "Expert Japanese",
    description:
      "Master sophisticated Japanese expressions and advanced language comprehension.",
    image: Castle,
    primary: "#594C69",
    light: "#EEEAF2",
    text: "日本語能力試験 N1",
    level: "N1",
    bg: "#F5F2F7",
  },
};

export default levels;