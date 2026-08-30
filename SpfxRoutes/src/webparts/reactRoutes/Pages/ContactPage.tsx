import * as React from 'react';
const ContactPage:React.FC=()=>{
return(
    <>
    <div style={styles.page}>
        <h1 style={styles.title}>
            Welcome to the Contact Page
        </h1>
        <p style={styles.text}>This the contact page of our react routes</p>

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
export default ContactPage;