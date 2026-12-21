console.log("Hello World")

document.body   /*  <body>
                        <div class="container">
                            <div class="box">box-1</div>
                            <div class="box">box-2</div>
                            <div class="box">box-3</div>
                            <div class="box">box-4</div>
                            <div class="box">box-5</div>
                        </div>

                        <-- Code Injected By Live Server -->
                        <script> code by live server </script>
                        <script src="script.js"></script>
                        <span id="PING_CONTENT_PUSH_NOTIFICATION" style="display: none;"></span>
                    </body> */

document.body.childNodes // => NodeList(10) [text, div.container, text, comment, text, script, text, script, text, span]
// text is the empty space between 2 elements

document.body.childNodes[0]     // #text

document.body.childNodes[1]     /* <div class="container">
                                        <div class="box">box-1</div>
                                        <div class="box">box-2</div>
                                        <div class="box">box-3</div>
                                        <div class="box">box-4</div>
                                        <div class="box">box-5</div>
                                    </div> */

document.body.childNodes[1].childNodes  // NodeList(11) [text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]

let cont = document.body.childNodes[1]
cont.childNodes     // NodeList(11) [text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]

cont.firstChild     // #text
cont.lastChild      // #text

// How to ignore "#text"? 
// Use "firstElementChild"

cont.firstElementChild  // Vo pehela child jo element hai.. /* <div class="box">box-1</div> */
cont.lastElementChild   // Vo aakhri child jo element hai.. /* <div class="box">box-5</div> */

cont.firstElementChild.style.color = "red";
cont.firstElementChild.style.backgroundColor = "Yellow";

cont.lastElementChild.parentElement //Last child jo element hai uska parent element     <div class="container"> 
//                                                                                          code 
//                                                                                      </div>  

document.body.firstElementChild                 // <div class="container">…</div>
document.body.firstElementChild.children        // HTMLCollection(5) [div.box, div.box, div.box, div.box, div.box]
document.body.firstElementChild.children[0]     // <div class="box" style="color: red; background-color: yellow;">box-1</div>
document.body.firstElementChild.children[0].nextElementSibling      // <div class="box">box-1</div>
document.body.firstElementChild.children[0].previousElementSibling  // null
document.body.firstElementChild.children[0].previousSibling         // #text
document.body.firstElementChild.children[0].nextSibling             // #text