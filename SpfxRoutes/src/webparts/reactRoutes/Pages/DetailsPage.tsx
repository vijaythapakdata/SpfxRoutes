import * as React from 'react';
const DetailsPage:React.FC=()=>{
return(
    <>
    <div style={styles.page}>
        <h1 style={styles.title}>
            Welcome to the Details Page
        </h1>
        <p style={styles.text}>This the Details page of our react routes</p>

    </div>
    </>
)
}
const styles={
    page:{
        padding:'20px',
    } as React.CSSProperties,
    title:{
        fontSize:'24px',
        fontWeight:'bold',
        marginBottom:'20px'
    } as React.CSSProperties,
    text:{
      fontSize:'16px',  
      lineHeight:'1.5',
      color:'#333'
    } as React.CSSProperties
}
export default DetailsPage;