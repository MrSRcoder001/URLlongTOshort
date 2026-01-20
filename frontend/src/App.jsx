import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";
import { v4 as uuidv4 } from 'uuid';


function App() {

  let [urls,setUrls]=useState([])
    let [newURL,setNewURL]=useState("");

    useEffect(() => {
        const fetchURLs = async () => {
            try {
                const response = await axios.get('http://localhost:8080/getURLs');
                const formattedURLs = response.data.map(url => ({
                    ...url,
                    createdAt: new Date(url.createdAt).toLocaleDateString()
                }));
                setUrls(formattedURLs);
            } catch (error) {
                console.error("Error fetching URLs:", error);
            }
        };
        fetchURLs();
    }, []);

    let addURL= async ()=>{
        if(newURL.trim() === "") return;
        const websiteName = getDomainPart(newURL);
        const shortUrl = uuidv4().substring(0,8); // simple short code
        try {
            await axios.post('http://localhost:8080/addURL', {
                websiteName,
                originalUrl: newURL,
                shortUrl
            });
            setUrls((prev)=>{
                return [...prev,{
                    websiteName,
                    originalUrl: newURL,
                    shortUrl,
                    createdAt: new Date().toLocaleDateString(),
                    id: uuidv4()
                }]
            });
            setNewURL("")
        } catch (error) {
            console.error("Error adding URL:", error);
        }
    }
    let addtask=(event)=>{
        setNewURL(event.target.value)
    }
    

    function getDomainPart(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.hostname;
        } catch {
            return url; // fallback
        }
    }


  return (
    <>
      <div>
        <div className='navbar'>
          <p style={{fontSize:"x-larger"}}>Linkkly</p>
          <div>
            <button style={{ backgroundColor: "black", color: "white" }}>Login</button>
            <button style={{ backgroundColor: "blue", color: "white" }}>Registation</button>
          </div>
        </div>
        <hr />

        <br /><br /><br />
        <h1 style={{ textAlign: "center", margin: "auto" }}>Shorten Your Looooong Linkd :)</h1>
        <br /><br />
        <div className='Container'>
          
          <div className='divsearch'>
            <input type="text" className='inputURL' placeholder='Enter Url' onChange={addtask}/>
            <button onClick={addURL}>Shorten Now</button>
          </div>
        </div>

        <br /> <br />

        <div>
          <table style={{padding:"10px"}}>
            <tr>

              <th>WEBSITE NAME</th>
              <th>SHORT URL</th>
              <th>LONG URL</th>
              <th>CREATE DATE</th>
            </tr>
            {urls.map(url => (
              <tr key={url.id || url._id}>
                <td>{url.websiteName}</td>
                <td><a href={`http://localhost:8080/${url.shortUrl}`} target="_blank" rel="noopener noreferrer">{url.shortUrl}</a></td>
                <td>{url.originalUrl}</td>
                <td>{url.createdAt}</td>
              </tr>
            ))}
          </table>
        </div>
      </div>
    </>
  )
}

export default App
























