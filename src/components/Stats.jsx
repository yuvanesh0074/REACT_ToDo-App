import "../styles/Stats.css";
import {FaTasks,FaCheckCircle,FaClock} from "react-icons/fa";

function Stats({total,completed,pending}){
return(
<div className="stats">

<div className="stat-card total">
<FaTasks className="stat-icon"/>
<h2>{total}</h2>
<p>Total Tasks</p>
</div>

<div className="stat-card completed">
<FaCheckCircle className="stat-icon"/>
<h2>{completed}</h2>
<p>Completed</p>
</div>

<div className="stat-card pending">
<FaClock className="stat-icon"/>
<h2>{pending}</h2>
<p>Pending</p>
</div>

</div>
);
}

export default Stats;