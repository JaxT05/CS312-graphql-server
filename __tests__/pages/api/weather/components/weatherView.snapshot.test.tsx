/**
 * @jest-environment node
 */
import { act, create } from "react-test-renderer";
import PageComponentWeatherView from "@/pages/components/weather";

describe("PageComponentWeather", () => {
  test("renders correctly", async () => {
    let component: any;
    await act(async () => {
      component = await create(
        <PageComponentWeatherView></PageComponentWeatherView>,
      );
    });
    expect(component.toJSON()).toMatchSnapshot();
  });
  test("clicks the h1 element and updates the state", async () => {
    let component: any;
    await act(async () => {
      component = await create(
        <PageComponentWeatherView></PageComponentWeatherView>,
      );
      component.root.findByType("h1").props.onClick();
    });
    expect(component.toJSON()).toMatchSnapshot();
  });
});
