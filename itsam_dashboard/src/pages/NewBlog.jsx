import { Form, Input, FormGroup, Label, Button } from "reactstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { loggedInAtom, userAtom } from "../App";
import { useNavigate } from "react-router-dom";

const NewBlog = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false)
  const [blogContent, setBlogContent] = useState([]);
  const [metaData, setMetaData] = useState();
  const [user] = useAtom(userAtom)
  const [formDisable,setFormDisable] = useState(false)
  const [inputType, setInputType] = useState("nothing");
  const [submitted,setSubmitted] = useState(false)
  const [loggedIn] = useAtom(loggedInAtom)

  const navigator = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    setMetaData(form);
    setFormDisable(true)
  };

  const addBlogContent = (event) => {
    event.preventDefault();
    const form = new FormData(event.target);

    const type = form.get("type");
    let payload;
    if (type === "main_heading") {
      const inputValue = form.get("main_heading");
      payload = { main_heading: inputValue };
    } else if (type === "second_heading") {
      const inputValue = form.get("second_heading");
      payload = { second_heading: inputValue };
    } else if (type === "paragraph") {
      const inputValue = form.get("paragraph");
      payload = { paragraph: inputValue };
    } else if (type === "link") {
      const destination = form.get("destination");
      const caption = form.get("caption");
      payload = { link: { caption: caption, destination: destination } };
    } else {
      return;
    }

    setInputType("nothing")

    const newState = [...blogContent, payload];
    setBlogContent(newState);
  };

  const Preview = ()=>{
    const blogLayout = blogContent.map((item) => {
      for(let key in item){
        if(key == 'main_heading'){
          return <h1>{item[key]}</h1>
        }
        if(key == 'second_heading'){
          return <h3>{item[key]}</h3>
        }
        if(key == 'paragraph'){
          return <p>{item[key]}</p>
        }
        if(key == 'link'){
          return <Link className="blog-link" to={item.link.destination}>{item.link.caption}</Link>
        }
        if(key == 'list'){
          const listItems = item.list
          const listLayout = listItems.map((item) =><li>{item}</li>)
          return(
            <ul>
              {
                listLayout
              }
            </ul>
          )
        }
      }
    })
    return(
      <div className="w-full h-full absolute z-10 bg-[rgb(0,0,30)] text-white flex flex-col justify-start items-start gap-3 p-3">
        <button className="bg-red-400 text-[rgb(0,0,30)] rounded-md flex justify-center items-center p-2" onClick={()=>setPreview(false)}>close</button>
        <div className="h-[90%] w-full flex flex-col justify-start items-start overflow-y-scroll overflow-x-hidden">
          {blogLayout}
        </div>
      </div>
    )
  }

  const blogSubmit = async () => {
    try {
      const form = metaData;
      form.append("author",user.id)
      form.append("blogContent", JSON.stringify(blogContent));
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response = await axios.post("https://itsam-backend.onrender.com/blogs", form, {
        headers: header,
      });
      setLoading(false);
      setStatus("blog added successfully");
      setSubmitted(true)
    } catch (err) {
      console.log(err);
      setLoading(false);
      setError("failed to upload the blog");
      setSubmitted(true)
    }
  };

  useEffect(()=>{
    if(!loggedIn){
      return navigator("/login")
    }
  },[])

  return (
    <div className="w-full h-full flex flex-col justify-start items-start relative">
      <Form
        className="w-full flex flex-row justify-start items-center gap-3"
        onSubmit={handleSubmit}
      >
        <FormGroup>
          <Label htmlFor="title">blog title</Label>
          <Input
            name="title"
            id="title"
            type="text"
            placeholder="blog title here"
            required
          />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="image">blog cover image</Label>
          <Input
            name="image"
            id="image"
            type="file"
            placeholder="blog cover imae"
            required
          />
        </FormGroup>
        <button className="py-2 bg-[rgb(0,0,30)] text-gray-50 rounded-md p-2" disabled={formDisable}>
          Add blog meta data
        </button>
        {formDisable && <span className="cursor-pointer" onClick={()=>setFormDisable(false)}>Enable form</span>}
      </Form>

      <div className="w-full h-[70%] flex flex-row rounded-md border border-gray-300">
        <div className="w-[20%] bg-gray-300 h-full flex flex-col justify-start items-center gap-2 p-2">
          <button
            onClick={() => setInputType("main_heading")}
            className="w-full bg-gray-50 hover:bg-gray-100 text-[rgb(0,0,30)] rounded-md p-2"
          >
            add heading
          </button>
          <button
            onClick={() => setInputType("second_heading")}
            className="w-full bg-gray-50 hover:bg-gray-100 text-[rgb(0,0,30)] rounded-md p-2"
          >
            add sub heading
          </button>
          <button
            onClick={() => setInputType("paragraph")}
            className="w-full bg-gray-50 hover:bg-gray-100 text-[rgb(0,0,30)] rounded-md p-2"
          >
            add paragraph
          </button>
          <button
            onClick={() => setInputType("link")}
            className="w-full bg-gray-50 hover:bg-gray-100 text-[rgb(0,0,30)] rounded-md p-2"
          >
            add link
          </button>
        </div>
        <div className="w-full h-full flex flex-col justify-start items-start p-4">
          <Form
            className="w-full flex flex-col gap-2"
            onSubmit={addBlogContent}
          >
            {inputType === "main_heading" && (
              <>
                <Input type="hidden" name="type" value="main_heading" />{" "}
                <Input
                  type="text"
                  name="main_heading"
                  placeholder="main heading here"
                  id="main_heading"
                  className="w-full"
                />
              </>
            )}
            {inputType === "second_heading" && (
              <>
                <Input type="hidden" name="type" value="second_heading" />
                <Input
                  type="text"
                  name="second_heading"
                  placeholder="second heading here"
                  id="second_heading"
                  className="w-full"
                />
              </>
            )}
            {inputType === "paragraph" && (
              <>
                <Input type="hidden" name="type" value="paragraph" />
                <Input
                  type="textarea"
                  name="paragraph"
                  placeholder="paragraph here"
                  id="paragraph"
                  className="w-full"
                />
              </>
            )}
            {inputType === "link" && (
              <>
                <Input type="hidden" name="type" value="link" />
                <Input
                  type="text"
                  name="destination"
                  placeholder="link destination here"
                  id="destination"
                  className="w-full"
                />
                <Input
                  type="text"
                  name="caption"
                  placeholder="link caption here"
                  id="caption"
                  className="w-full"
                />
              </>
            )}
            {inputType === "nothing" && <span className="text-[rgb(0,0,30)]">select the tool on the tollbar to add something</span>}
            <button className="w-[30%] mt-5 px-5 py-3 bg-[rgb(0,0,30)] text-gray-50 rounded-md">
              add content
            </button>
          </Form>
        </div>
      </div>

      <div className="flex flex-row justify-start items-center gap-4 mt-3">
        <button className="p-2 px-3 bg-[rgb(0,0,30)] text-gray-50 rounded-md" onClick={()=>setPreview(true)}>
          preview
        </button>
        <button
          className="p-2 px-3 bg-green-300 text-green-600 rounded-md"
          onClick={blogSubmit}
          disabled={submitted}
        >
          addBlog
        </button>
      </div>
      <span className="text-sm text-[rgb(0,0,30)]">
        *previewer only previews the blog contents without the imag cover and
        the title
      </span>

      {loading && (
        <div className="my-5 animate-spin border-4 border-[rgb(0,0,30)] border-b-gray-50 w-8 h-8 rounded-[32px]"></div>
      )}
      {<span className="text-[rgb(0,0,30)]">{status}</span>}
      {<span className="text-[rgb(0,0,30)]">{error}</span>}
      {preview && <Preview />}
    </div>
  );
};

export default NewBlog;
