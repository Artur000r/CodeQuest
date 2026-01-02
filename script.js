// script.js

document.addEventListener('DOMContentLoaded', function() {
    // CodeMirror-ի ինիցիալիզացիա
    var codeEditor = CodeMirror.fromTextArea(document.getElementById('codeEditor'), {
        lineNumbers: true,
        mode: 'javascript',
        theme: 'tomorrow-night-bright'
    });

    // «Run Code» կոճակի event listener
    document.getElementById('runButton').addEventListener('click', function() {
        var code = codeEditor.getValue();
        runUserCode(code);
    });
});

function runUserCode(code) {
    // Մաքրել նախորդ արդյունքը
    document.getElementById('output').innerHTML = '';

    // Փորձել կատարել օգտատիրոջ կոդը bezopasno environments-ում
    try {
        // «moveHero» ֆունկցիան հասանելի է օգտատիրոջ կոդից
        eval(code);
        document.getElementById('output').innerHTML = "Կոդը հաջողությամբ կատարվեց։";
    } catch (error) {
        document.getElementById('output').innerHTML = "Սխալ՝ " + error.message;
    }
}
