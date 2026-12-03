import Link from "next/link";
import styles from "./pdf-to-powerpoint-guide.module.css";
import { Gallery, Screenshot, OutputIllustration, ReturnToTool } from "./pdf-to-powerpoint-guide-interactions";
export function PdfToPowerpointGuide() {
    return <div className={styles.guide}>
    <nav className={"toc"} aria-label={"On this page"}>
    <div className={"wrap"}>
    <a href={"#C02"}>How it works</a>
    <a href={"#C03"}>Inside the PPTX</a>
    <a href={"#C04"}>Pages &amp; settings</a>
    <a href={"#C05"}>Check your slides</a>
    <a href={"#C06"}>Limits &amp; privacy</a>
    <a href={"#C07"}>FAQs</a>
    <a href={"#C08"}>Related tools</a>
    <a href={"#C09"}>Get started</a>
    </div>
    </nav>
    <section className={"section wrap editorial"} id={"C02"} data-section={"C02"}>
    <div className={"sectionline"}>
    <span className={"number"}>02</span>
    <h2>How to convert PDF to PowerPoint</h2>
    </div>
    <div className={"copy"}>
    <p>Keep your source PDF, then follow these steps to convert PDF to PPTX.</p>
    <ol>
    <li>
    <strong>Choose your PDF.</strong> Use Select PDF file or drag one PDF into the drop area. Check the filename and preview before continuing.</li>
    <li>
    <strong>Review the options.</strong> Select the pages you need, choose a slide size and review resolution and text recognition. The settings guide below explains each choice.</li>
    <li>
    <strong>Convert and download.</strong> Choose Convert to PPTX. When the conversion finishes, use Download PowerPoint to save the presentation. The result also includes a Page conversion report.</li>
    <li>
    <strong>Open the presentation.</strong> Check the slides and speaker notes before sharing. Use Back to options if you want to change settings, or Start over to begin with another PDF.</li>
    </ol>
    </div>
    <Gallery steps={[{ "title": "Select", "text": "Review one PDF selected in the live tool.", "src": "asset-1.webp", "alt": "PDFPilot production · selected synthetic PDF" }, { "title": "Choose settings", "text": "Select pages, slide size and text-recognition mode.", "src": "asset-2.webp", "alt": "PDFPilot production · synthetic PDF conversion settings" }, { "title": "Download", "text": "Review the finished conversion and download the PowerPoint.", "src": "asset-3.webp", "alt": "PDFPilot production · completed synthetic PDF conversion" }]}/>
    </section>
    <section className={"section wrap editorial"} id={"C03"} data-section={"C03"}>
    <div className={"sectionline"}>
    <span className={"number"}>03</span>
    <h2>What your PowerPoint file contains</h2>
    </div>
    <div className={"copy"}>
    <p>A PDF to PowerPoint presentation can preserve page content for a slideshow without rebuilding the original document as editable objects. Here is what this conversion produces.</p>
    <div className={"tablewrap"}>
    <table className={"decisiontable"}>
    <thead>
    <tr>
    <th scope={"col"}>PDF content</th>
    <th scope={"col"}>Where it appears</th>
    <th scope={"col"}>What you can do</th>
    </tr>
    </thead>
    <tbody>
    <tr>
    <td data-label={"PDF content"}>Page appearance</td>
    <td data-label={"Where it appears"}>An image in the slide layout, displayed as the slide background.</td>
    <td data-label={"What you can do"}>Reorder slides and add your own PowerPoint text or shapes. The source page remains a single image.</td>
    </tr>
    <tr>
    <td data-label={"PDF content"}>Selectable source text</td>
    <td data-label={"Where it appears"}>Speaker notes, when text can be extracted.</td>
    <td data-label={"What you can do"}>Review or reuse the text from the notes. It is not placed into editable text boxes on the slide.</td>
    </tr>
    <tr>
    <td data-label={"PDF content"}>Text inside a scan</td>
    <td data-label={"Where it appears"}>Speaker notes when text recognition recovers it.</td>
    <td data-label={"What you can do"}>Proofread the recognized text before using or sharing it.</td>
    </tr>
    <tr>
    <td data-label={"PDF content"}>Original charts, tables and artwork</td>
    <td data-label={"Where it appears"}>Part of the page image.</td>
    <td data-label={"What you can do"}>Use the original source document if you need to change chart values, table cells or individual design elements.</td>
    </tr>
    </tbody>
    </table>
    </div>
    <p>Need to rewrite an existing slide or restyle its separate elements? Start with the original presentation, or choose a workflow that explicitly reconstructs editable objects. This tool downloads .pptx files; it does not export the older .ppt format.</p>
    </div>
    <OutputIllustration />
    <Gallery steps={[{ "title": "Visible slide", "text": "Actual downloaded PPTX, rendered for inspection.", "src": "asset-4.webp", "alt": "Synthetic QA output · rendered slide 1" }, { "title": "Speaker notes", "text": "Exact text extracted from the downloaded PPTX notes.", "src": "asset-5.webp", "alt": "Exact notes evidence illustration · not a PowerPoint interface screenshot" }]}/>
    </section>
    <section className={"section wrap editorial"} id={"C04"} data-section={"C04"}>
    <div className={"sectionline"}>
    <span className={"number"}>04</span>
    <h2>Choose pages and conversion settings</h2>
    </div>
    <div className={"copy"}>
    <ul className={"checklist"}>
    <li>Pages: include all pages or choose only the pages needed. Check the selection against the preview; correct any invalid range before converting.</li>
    <li>Slide size: choose Match first selected page, Widescreen · 16:9 or Standard · 4:3. All slides use the selected size. Differently sized PDF pages fit within that space without stretching, so check margins and whitespace.</li>
    <li>Resolution: choose 150 DPI · faster or 300 DPI · small print. Higher resolution can need more browser memory. It cannot recover detail that is missing from the PDF.</li>
    <li>Text recognition: No OCR · selectable text uses existing PDF text. Auto · recognize pages without text targets pages without selectable text. Free OCR · recognize every selected page runs recognition across your selection.</li>
    </ul>
    <p>Text recognition adds text to speaker notes. It does not translate the document. Review the result, especially names, numbers and text from faint or skewed scans.</p>
    </div>
    <Gallery steps={[{ "title": "Page selection", "text": "Convert all pages or specify the pages you need.", "src": "asset-2.webp", "alt": "PDFPilot production · one selected PDF page and 4:3 slide size" }, { "title": "Text recognition", "text": "Free OCR was tested on an English scanned sample.", "src": "asset-6.webp", "alt": "PDFPilot production · Free OCR settings for an English scanned sample" }]}/>
    <div className={"settings-example"} aria-label={"Illustrative page selection and slide sizing"}>
    <span className={"eyebrow"}>PAGE-SELECTION EXAMPLE</span>
    <div className={"selection-flow"}>
    <div>
    <small>Source PDF</small>
    <div className={"page-tiles"}>
    <span className={"selected"}>1</span>
    <span>2</span>
    <span className={"selected"}>3</span>
    </div>
    </div>
    <b aria-hidden={"true"}>→</b>
    <div>
    <small>Pages: 1, 3</small>
    <div className={"slide-tiles"}>
    <span>Page 1</span>
    <span>Page 3</span>
    </div>
    </div>
    </div>
    <p>Two selected pages become two slides. One slide size applies to the presentation.</p>
    <small>Illustrative selection only. Use the live settings to choose pages and slide size.</small>
    </div>
    </section>
    <section className={"section wrap editorial"} id={"C05"} data-section={"C05"}>
    <div className={"sectionline"}>
    <span className={"number"}>05</span>
    <h2>Check your PowerPoint before presenting</h2>
    </div>
    <div className={"copy"}>
    <p>Check the downloaded presentation at the size you plan to present it.</p>
    <ul className={"checklist"}>
    <li>Slide count and order: compare the slides with the PDF pages you selected. Use the Page conversion report to investigate a page that needs attention.</li>
    <li>Appearance: inspect small text, image detail, page edges and whitespace. Check how each page fits the chosen slide size.</li>
    <li>Speaker notes: correct extracted or recognized text, and remove anything that should not accompany the shared presentation.</li>
    <li>Links and interactive content: test anything the audience needs. Do not assume a visible PDF link becomes a working PowerPoint link. A static PDF cannot restore the original animations.</li>
    </ul>
    <p>Keep the source PDF. If the result does not fit the task, adjust the available options or return to the original source document.</p>
    </div>
    <div className={"sample-card"}>
    <div>
    <Screenshot {...{ "src": "asset-5.webp", "alt": "Exact speaker notes extracted from the tested PowerPoint outputs", "caption": "Exact notes from the synthetic PPTX test · evidence illustration, not a PowerPoint UI screenshot" }}/>
    </div>
    <div>
    <span className={"eyebrow"}>VERIFIED SAMPLE</span>
    <strong className={"sample-title"}>Two PDF pages. Two slides.</strong>
    <p>The visible pages are images. Available selectable text appears in speaker notes. The scanned second page has no extracted notes in this No OCR sample.</p>
    <a className={"sample-download"} href={"/samples/pdf-to-powerpoint/PDFPilot-PDF-to-PowerPoint-Tested-Sample.pptx"} download={"PDFPilot-PDF-to-PowerPoint-Tested-Sample.pptx"}>Download the tested sample PPTX <span aria-hidden={"true"}>↓</span>
    </a>
    <p className={"caption"}>Fixed synthetic QA output—not a conversion of any file selected in this converter.</p>
    </div>
    </div>
    </section>
    <section className={"section wrap editorial"} id={"C06"} data-section={"C06"}>
    <div className={"sectionline"}>
    <span className={"number"}>06</span>
    <h2>File limits and local processing</h2>
    </div>
    <div className={"copy"}>
    <p>The current tool displays these limits:</p>
    <ul className={"checklist"}>
    <li>One PDF at a time, up to 100 MB.</li>
    <li>Up to 200 selected pages per conversion.</li>
    <li>A source PDF containing up to 2,000 pages.</li>
    </ul>
    <p>Large PDFs and higher-resolution slides can require more browser memory. A file within these limits may still be too complex to convert. Select only the pages you need, or prepare a smaller source PDF if the full document is unnecessary.</p>
    <p>Local files are processed in your browser. The site’s processing notice also states that URL imports and external resources may use server requests; that notice is not a promise of offline operation.</p>
    <p>If conversion stops, check the error message. Correct invalid page ranges. For a damaged PDF, export a fresh copy. For a password-protected file, use an unprotected copy you are authorized to open and convert; this tool has no password-entry control.</p>
    </div>
    </section>
    <section className={"section wrap editorial"} id={"C07"} data-section={"C07"}>
    <div className={"sectionline"}>
    <span className={"number"}>07</span>
    <h2>PDF to PowerPoint questions</h2>
    </div>
    <details className={"faq"}>
    <summary>
    <h3>Is PDF to PowerPoint free to use?</h3>
    <span aria-hidden={"true"}>⌄</span>
    </summary>
    <div className={"answer"}>
    <p>Yes. You can currently convert supported PDFs and download the PowerPoint file without payment or creating an account. The displayed file and page limits apply.</p>
    </div>
    </details>
    <details className={"faq"}>
    <summary>
    <h3>Can I convert a scanned PDF?</h3>
    <span aria-hidden={"true"}>⌄</span>
    </summary>
    <div className={"answer"}>
    <p>Yes. Scanned pages can become slide images. Enable text recognition if you also need text from the scan in speaker notes. This does not make the visible page text individually editable. Proofread the notes; recognition results depend on the scan and language.</p>
    </div>
    </details>
    </section>
    <section className={"section wrap editorial"} id={"C08"} data-section={"C08"}>
    <div className={"sectionline"}>
    <span className={"number"}>08</span>
    <h2>Prepare or convert another file</h2>
    </div>
    <div className={"copy"}>
    <div className={"related-grid"}>
    <Link className={"related-card"} href={"/powerpoint-to-pdf"} prefetch={false}>
    <strong>PowerPoint to PDF <span aria-hidden={"true"}>→</span>
    </strong>
    <span>Convert in the opposite direction when your source is a supported PPTX file.</span>
    <span className={"task-link"}>Open PowerPoint to PDF ↗</span>
    </Link>
    <Link className={"related-card"} href={"/compress-pdf"} prefetch={false}>
    <strong>Compress PDF <span aria-hidden={"true"}>→</span>
    </strong>
    <span>Try reducing your source PDF’s file size, then check its clarity before conversion.</span>
    <span className={"task-link"}>Open Compress PDF ↗</span>
    </Link>
    <Link className={"related-card"} href={"/split-pdf"} prefetch={false}>
    <strong>Split PDF <span aria-hidden={"true"}>→</span>
    </strong>
    <span>Create a smaller PDF from a larger document when you need a separate file.</span>
    <span className={"task-link"}>Open Split PDF ↗</span>
    </Link>
    </div>
    </div>
    </section>
    <section className={"section wrap editorial"} id={"C09"} data-section={"C09"}>
    <div className={"finalcta"}>
    <h2>Ready to turn your PDF into slides?</h2>
    <p>Choose a PDF, select the pages you need and check the finished PowerPoint before presenting.</p>
    <ReturnToTool />
    </div>
    </section>
    </div>;
}
