import React, { useState } from "react";
import "./Translator.css";
import languageList from "./language.json";

export default function Translator() {

  const [outputFormat, setOutputFormat] = useState("hi");
  const [translatedText, setTranslatedText] = useState("Translation");
  const [inputText, setInputText] = useState("");

  const handleRemoveInputText = () => {
    setInputText("");
    setTranslatedText("Translation");
  };

  const handleTranslate = async () => {

    if (!inputText) return;

    document.querySelector(".fa.fa-spinner.fa-spin").style.display = "block";
    document.querySelector(".translate").style.display = "none";

    try {

      const url =
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${outputFormat}&dt=t&q=${encodeURIComponent(inputText)}`;

      const response = await fetch(url);
      const data = await response.json();

      const translated = data[0][0][0];
      setTranslatedText(translated);

    } catch (error) {
      console.log(error);
      alert("Translation failed. Please try again.");
    }

    document.querySelector(".fa.fa-spinner.fa-spin").style.display = "none";
    document.querySelector(".translate").style.display = "block";
  };

  return (
    <div className="container">

      <div className="row1">

        <span style={{fontWeight:"bold"}}>English</span>

        <svg
          className="reversesvg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          style={{visibility:"hidden"}}
        >
          <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3z"></path>
        </svg>

        <select
          value={outputFormat}
          onChange={(e) => {
            setOutputFormat(e.target.value);
            setTranslatedText("Translation");
          }}
        >
          {Object.keys(languageList).map((key, index) => {
            const language = languageList[key];
            return (
              <option key={index} value={key}>
                {language.name}
              </option>
            );
          })}
        </select>

      </div>

      <div className="row2">

        <div className="inputText">

          <svg
            className="removeinput"
            style={{ display: inputText.length ? "block" : "none" }}
            onClick={handleRemoveInputText}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
          </svg>

          <textarea
            value={inputText}
            placeholder="Enter English Text"
            onChange={(e) => setInputText(e.target.value)}
          />

        </div>

        <div className="outputText">
          {translatedText}
        </div>

      </div>

      <div className="row3">

        <button className="btn" onClick={handleTranslate}>
          <i className="fa fa-spinner fa-spin" style={{ display: "none" }}></i>
          <span className="translate">Translate</span>
        </button>

      </div>

    </div>
  );
}