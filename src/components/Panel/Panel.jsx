function Panel({ as: Tag = "div", className = "", children, ...props }) {
    return (
        <Tag
            className={`${className} rounded-lg border border-subtle bg-light-background`}
            {...props}
        >
            {children}
        </Tag>
    )
}

export default Panel