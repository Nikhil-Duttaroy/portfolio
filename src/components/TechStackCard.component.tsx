import React from "react";
import Card from "./Card/Card.component";
import { techStack } from "../Utils/techStack";
import { HiMiniSquare3Stack3D } from "react-icons/hi2";
import CardTitle from "./Card/CardTitle.component";
import CardList from "./Card/CardList.component";
import Pill from "./Pill.component";

const TechStackCard = () => {
  return (
    <Card
      className="col-span-3 row-span-full flex flex-col items-center gap-6"
      type="tech"
    >
      <CardTitle title="Tech Arsenal" icon={HiMiniSquare3Stack3D} />
      <CardList
        items={techStack}
        className="grid grid-cols-1 landscapes:grid-cols-3 lg:gap-2.5"
        renderItem={(item) => (
          <Pill
            key={item.name}
            icon={item.icons}
            name={item.name}
            className="px-8 py-2 lg:py-1 justify-start items-center gap-4 cursor-default"
          />
        )}
      />
    </Card>
  );
};

export default TechStackCard;
