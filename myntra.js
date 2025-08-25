import React from "react";
import ReactDOM from "react-dom/client"

function Card(props){
    return(
        <div style={{display:"flex",flexDirection:"column",border:"2px solid black", padding:"2px", height:"500px", overflow:"hidden", boxSizing:"border-box"}}>
            
            <img src="https://imgs.search.brave.com/XD_MMzVx8DZYwc0CExWZnHYFnbWuvE2UMHCMnZkT224/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubXludGFzc2V0/cy5jb20vZHByXzIs/cV82MCx3XzIxMCxj/X2xpbWl0LGZsX3By/b2dyZXNzaXZlL2Fz/c2V0cy9pbWFnZXMv/MjM5MDA2ODAvMjAy/My84LzIyLzQ5MjQy/NWM3LWQ0NmUtNGIw/Yy04NjIxLWJlNWFh/MTU0NjZhOTE2OTI3/MDMxNTA3NzctVVMt/UG9sby1Bc3NuLU1l/bi1Uc2hpcnRzLTY5/MzE2OTI3MDMxNTA0/MjktMS5qcGc"
            style={{height:"200px", width:"100%", objectFit:"cover"}}/>
            <div style={{textAlign:"center", padding:"15px",display:"flex",flexDirection:"column", justifyContent:"center", flexGrow:1}}>
                <h2 style={{margin:"5px 0"}}>{props.cloth}</h2>
                <h2 style={{margin:"5px 0"}}>{props.offer}</h2>
                <h2 style={{margin:"10px 0", color:"#007BFF", cursor:"pointer"}}>Shop Now</h2>
            </div>
        </div>
    )
}

const arr = [
    {cloth:"T-shirt" ,offer:"40-60% off"},
    {cloth:"Shirt" ,offer:"0-60% off"},
    {cloth:"Shoes" ,offer:"10-20% off"},
    {cloth:"Pant" ,offer:"Focut me"},
    {cloth:"Hoodie" ,offer:"5-6% off"},
    {cloth:"Muffler" ,offer:"20-40% off"},
    {cloth:"Socks" ,offer:"0% off"},
    {cloth:"Winter wear" ,offer:"10-15% off"},
    {cloth:"Top" ,offer:"1.5-6.0% off"},
    {cloth:"Kurti" ,offer:"80-100% off"},
    {cloth:"Kurta" ,offer:"70-90% off"},
]

function App(){
    return(
        <div style={{display:"flex", height:"100px", flexWrap:"wrap", gap:"20px"}}>
            {/* <Card cloth="T-shirt" offer="40-60% off"/>
            <Card cloth="Shirt" offer="10-30% off"/>
            <Card cloth="Pant" offer="20-50% off"/>
            <Card cloth="Jeans" offer="50-100% off"/>
            <Card cloth="Shirt" offer="Focut me"/>
            <Card cloth="Shirt" offer="5-6% off"/>
            <Card cloth="Shirt" offer="0% off"/>
            <Card cloth="T-shirt" offer="40-60% off"/>
            <Card cloth="Shirt" offer="10-30% off"/>
            <Card cloth="Pant" offer="20-50% off"/>
            <Card cloth="Jeans" offer="50-100% off"/>
            <Card cloth="Shirt" offer="Focut me"/>
            <Card cloth="Shirt" offer="5-6% off"/>
            <Card cloth="Shirt" offer="0% off"/>
            <Card cloth="T-shirt" offer="40-60% off"/>
            <Card cloth="Shirt" offer="10-30% off"/>
            <Card cloth="Pant" offer="20-50% off"/>
            <Card cloth="Jeans" offer="50-100% off"/>
            <Card cloth="Shirt" offer="Focut me"/>
            <Card cloth="Shirt" offer="5-6% off"/>
            <Card cloth="Shirt" offer="0% off"/>  */}

            {
                arr.map((value,index)=> <Card cloth={value.cloth} offer={value.offer} key={index}/>)
            }
        </div>
    )
}

const Root = ReactDOM.createRoot(document.getElementById('root'));
Root.render(<App/>);