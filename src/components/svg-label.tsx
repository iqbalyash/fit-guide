function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Real SVG title and desc nodes. Injected as markup so React 19 does not hoist them into the document head. */
export function SvgLabel({ title, desc }: { title: string; desc: string }) {
  return (
    <g
      dangerouslySetInnerHTML={{
        __html: `<title>${escapeXml(title)}</title><desc>${escapeXml(desc)}</desc>`,
      }}
    />
  );
}
