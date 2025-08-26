import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Exerice01 } from "./component/Exerice01";
import "./App.css";
import { Exersice02 } from "./component/Exersice02";
import { ChangeColor } from "./component/ChangeColor";
import { Exersice04 } from "./component/Exersice04";
import { Form } from "./component/Form";
import { CountText } from "./component/CountText";
import { Select } from "./component/Select";
import { CheckBox } from "./component/CheckBox";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bai01  */}
    <Exerice01></Exerice01>
    {/* Bai02  */}
    <Exersice02></Exersice02>
    {/* Bai03 */}
    <ChangeColor></ChangeColor>
    {/* Bai04  */}
    <Exersice04></Exersice04>
    {/* Bai05 */}
    <Form></Form>
    {/* Bai06 */}
    <CountText></CountText>
    {/* Bai07 */}
    <Select></Select>
    {/* Bai08  */}
    <CheckBox></CheckBox>
  </StrictMode>
);
