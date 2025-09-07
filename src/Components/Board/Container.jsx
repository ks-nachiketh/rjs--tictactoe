const Container  = ({Element, children, ...props}) => {

    return (
        <Element {...props}>

            {children}

        </Element>
    );
}

export default Container;