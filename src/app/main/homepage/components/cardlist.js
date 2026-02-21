import React from "react";
import ImageCard from "../../../../components/ui/card";

export default function CardList(){
    return (
        <div style={containerstyle}>
            <ImageCard
            image="https://www.autoshippers.co.uk/blog/wp-content/uploads/bugatti-centodieci-696x392.jpg"
            title="cars"
            description="Speed"
        />

        <ImageCard
            image="https://chevrolet.com.ph/wp-content/uploads/2024/04/What-Makes-a-Car-a-%E2%80%98Sports-Car.png"
            title="cars"
            description="Speed"
        />

        <ImageCard
            image="https://www.kbb.com/wp-content/uploads/2025/02/2025-chevrolet-corvette-zr1-coupe-front-right.jpg"
            title="cars"
            description="Speed"
        />
        </div>

        


    );
}

const containerstyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexwrap:"wrap",
    padding:"40px",
};