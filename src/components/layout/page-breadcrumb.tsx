import { Link } from '@tanstack/react-router'

type PageBreadcrumbItem = {
    title: string
    href?: string
}

type PageBreadcrumbProps = {
    items: PageBreadcrumbItem[]
}

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
    return (
        <nav className='me-auto flex items-center gap-2 text-sm font-medium'>
            {items.map((item, index) => (
                <span key={`${item.title}-${index}`} className='flex items-center gap-2'>
                    {index > 0 && <span className='text-muted-foreground'>/</span>}
                    {item.href ? (
                        <Link
                            to={item.href}
                            className='text-foreground transition-colors hover:text-primary'
                        >
                            {item.title}
                        </Link>
                    ) : (
                        <span className='font-semibold'>{item.title}</span>
                    )}
                </span>
            ))}
        </nav>
    )
}