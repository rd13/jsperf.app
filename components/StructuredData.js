function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escapes `<` so a `</script>` inside benchmark code can't break out of the tag
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function WebSite() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "jsPerf",
    alternateName: "jsPerf.app",
    url: "https://jsperf.app/",
    sameAs: ["https://github.com/rd13/jsperf.app"],
  };

  return <JsonLd data={data} />;
}

export function SoftwareSourceCode({ name, description, text, programmingLanguage = "JavaScript", version }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "codeSampleType": "Snippet", 
    programmingLanguage,
    name,
    description,
    text,
    version
  };

  return <JsonLd data={data} />;
}
