import "../styles/Header.css";
import {FaClipboardCheck} from "react-icons/fa";

function Header({date,time}){
return(
<header className="header">

<div className="header-top">

<div className="title">

<div className="logo">
<FaClipboardCheck/>
</div>

<div>
<h1>Todo-App</h1>
<p className="subtitle">Stay organized and productive</p>
</div>

</div>

</div>

<div className="header-info">
<p>{date}</p>
<p>{time}</p>
</div>

</header>
);
}

export default Header;