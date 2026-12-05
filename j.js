function saveContact() {

    const name = "Your Name";
    const phone = "+91XXXXXXXXXX";

    const contact = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL;TYPE=CELL:${phone}
END:VCARD`;

    const blob = new Blob([contact], {
        type: "text/vcard;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "MyContact.vcf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}