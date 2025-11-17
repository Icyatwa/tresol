import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Loader from "./../components/Loader";
import Toaster from "./../components/Toaster";

function BlogData({ data, blogdata }: any) {

  const blogContent = blogdata.blogData;
  const blogLayout = blogContent.map((item: any) => {
    for (let key in item) {
      if (key == "main_heading") {
        return <h1>{item[key]}</h1>;
      }
      if (key == "second_heading") {
        return <h3>{item[key]}</h3>;
      }
      if (key == "paragraph") {
        return <p>{item[key]}</p>;
      }
      if (key == "link") {
        return (
          <Link className="blog-link" to={item.link.destination}>
            {item.link.caption}
          </Link>
        );
      }
      if (key == "list") {
        const listItems = item.list;
        const listLayout = listItems.map((item: any) => <li>{item}</li>);
        return <ul>{listLayout}</ul>;
      }
    }
  });

  return (
    <div className="blogpost">
      <div className="blogpost-metadata">
        <div className="blogpost-image">
          <img src={data.imageurl} />
        </div>
        <div className="blogpost-metadata-wrapper">
          <h1 className="blogpost-title">{data.title}</h1>
          <div
            className="blogpost-metadata-data"
          >
            <Link to="" className="author-info">
            <div className="author-info-image-wrapper">
              <img className="author-info-image" src={data.author.imageurl} />
            </div>
            <span className="author-info-name">{data.author.fullname} </span>
          </Link>

            <span>{data.date}</span>
          </div>
        </div>
      </div>
      <div className="blogpost-content">{blogLayout}</div>
    </div>
  );
}

export default function BlogPage() {
  const { blogid } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({title:"none",imageurl:"none",date:"none",author:{fullname:"none",imageurl:"none",id:"none"}});
  const [toaster, setToaster] = useState(false);
  const [toasterMesage, setToasterMessage] = useState("");
  const [blogData, setBlogData] = useState({
    blogData: [{ loading: "loading" }],
  });

  useEffect(() => {
    const dataHandler = async () => {
      const apiKey = "dGVzdGluZ2FwaWtleXRvdXNl";
      const header = { apiKey: apiKey };
      const response: any = await axios
        .get(`https://itsam-backend.onrender.com/blog/${blogid}`, { headers: header })
        .catch((err) => {
          setToaster(false);
          setToasterMessage(err.message);
          setToaster(true);
        })
        .finally(() => {
          setIsLoading(false);
        });
      setData(response.data.data[0]);

      const content = response.data.data[0].content;
      const data: any = await axios
        .get(`https://itsam-backend.onrender.com/blogfile/${content}`, { headers: header })
        .catch((err) => {
          setToaster(false);
          setToasterMessage(err.message);
          setToaster(true);
        });

        const blogContent = data.data.data;
      setBlogData(blogContent);

      const authorId = response.data.data[0].author
      await axios
        .get(`https://itsam-backend.onrender.com/authorinfo/${authorId}`, { headers: header })
        .catch((err) => {
          console.log(err)
        }).then((response:any) =>{
          const fullname = response.data.data[0].fullname
          const imageurl = response.data.data[0].imageurl
          const id = response.data.data[0].id

          setData(prev => {
            const newObj = {...prev,author:{fullname:fullname,imageurl:imageurl,id:id}}
            return newObj
          })
        })
    };

    if (isLoading) {
      try {
        dataHandler();
      } catch (err) {
        console.log(err);
      }
    }
  }, []);

  return (
    <>
      {toaster && <Toaster message={toasterMesage} />}
      {isLoading && <Loader />}
      <BlogData data={data} blogdata={blogData} />
    </>
  );
}
