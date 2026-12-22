export function FooterSection({ content }: { content: any }) {
    return (
        <footer className="py-12 px-6 border-t bg-background text-sm text-center text-muted-foreground">
            <p>{content.copyright}</p>
        </footer>
    )
}
