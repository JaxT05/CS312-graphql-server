import type { NextPage } from "next";
import React, { useState, useEffect } from "react";

const PageComponentWeatherView: NextPage = () => {
  interface WeatherProps {
    weather: string;
    tempF: string;
  }

  const WeatherViewComponent = (props: WeatherProps) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      setCount(1);
    }, []);

    return (
      <h1 onClick={() => setCount(count + 1)}>
        The weather is {props.weather}, {props.tempF}, {count}
      </h1>
    );
  };

  return <WeatherViewComponent weather="sunny" tempF="90º" />;
};

export default PageComponentWeatherView;
