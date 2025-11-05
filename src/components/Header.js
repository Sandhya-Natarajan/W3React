import styles from './Header.module.css';
import Logo from './Logo';
import Menu from './Menu';

function Header()
{
    const styleInfo = { bgcolor:"blue", color:"#fff" };
    const fontInfo= {size:"16px", style:"italic"};

    return(
    <div className={styles.header}>
    <Logo styleInfo={styleInfo}/>
    <Menu fontInfo={fontInfo}/>

    </div>

    );
}

export default Header;