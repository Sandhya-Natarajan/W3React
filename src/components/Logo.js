function Logo(props)
{
    const {styleInfo}= props;
    const {bgcolor, color}=styleInfo;
    return(

        <h1 style={{color: color, backgroundColor: bgcolor}}>W3Dreams</h1>
    );

}

export default Logo;