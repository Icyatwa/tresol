import axios from "axios";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFormSubmit = async (event: any) => {
    event.preventDefault();

    try {
      setLoading(true);
      const data: FormData = new FormData(event.target);
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post(
        "https://itsam-backend.onrender.com/messages",
        data,
        {
          headers: header,
        }
      );

      console.log(response);

      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("failed to add messages to the database");
    }
  };

  return (
    <div className="contact">
      <div className="head">
        <span>HIRE ME</span>
        <div className="head-words">
          <p>Please remember to write down your email in message</p>
        </div>
      </div>
      <div className="form">
        <form action="" method="post" onSubmit={handleFormSubmit}>
          <div className="top">
            <input
              type="number"
              name="telephone"
              id=""
              placeholder="Telephone"
            />
            <input type="text" name="names" id="" placeholder="Names" />
          </div>
          <div className="middle">
            <input type="email" name="email" id="" placeholder="email" />
            <textarea
              name="message"
              id=""
              cols={30}
              rows={10}
              placeholder="Message goes here..."
            ></textarea>
          </div>
          <div className="bottom">
            <input type="submit" value="Get in touch" name="submit" />
          </div>
        </form>
      </div>
      <div className="bottom-appretiations">
        <span>usually we answer in 24 hours of the business dyas</span>
      </div>
      {loading && <span>Loading ...</span>}
      <span>{error}</span>
    </div>
  );
}
