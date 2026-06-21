const fs = require("fs");
const path = require("path");
const ADODB = require("node-adodb");


module.exports = async function main(DB_PATH) {
    const conn = ADODB.open(
        `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${DB_PATH};`
    );

    conn.schema(20).then(console.log);
    const urls = new Set();

    urls.add("http://localhost/");

    try {
        const newsRows = await conn.query(
            "SELECT id FROM News"
        );

        newsRows.forEach(row => {
            urls.add(
                `http://localhost/news.asp?id=${row.id}`
            );
        });

        console.log(`News: ${newsRows.length}`);
    } catch (err) {
        console.log("News表不存在");
    }

    try {
        const productRows = await conn.query(
            "SELECT id FROM Product"
        );

        productRows.forEach(row => {
            urls.add(
                `http://localhost/product.asp?id=${row.id}`
            );
        });

        console.log(`Product: ${productRows.length}`);
    } catch (err) {
        console.log("Product表不存在");
    }

    fs.writeFileSync(
        path.join(__dirname, "urls.json"),
        JSON.stringify(
            [...urls],
            null,
            2
        )
    );

    console.log(
        `生成 ${urls.size} 个URL`
    );
}