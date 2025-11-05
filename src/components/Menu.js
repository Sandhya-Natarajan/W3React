import React from "react";

class Menu extends React.Component
{
    render()
    {
        const {fontInfo}=this.props;
        const {size,style}=fontInfo;
        return (
            <p style={{fontSize: size, fontStyle: style}}>Home | About | Service | Contact</p>
        );

    }
}

export default Menu;