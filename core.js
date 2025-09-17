//Frame types:
//text_with_exit_button

//George macro rules:
//%%n -> new line
//%%action -> add onclick to function named the first word after %%action


const frame_object = {
    type: "",
    text_content: "",
}

async function create_frame(frame_object) {
    const inner_device = document.querySelector(".device_inner");
    inner_device.innerHTML = "";
    if (frame_object.type == "text_with_exit_button") {
        const frame_div = document.createElement("div");
        frame_div.classList.add("frame");

        // Apply George macro rules
        let text = frame_object.text_content
            .replace(/%%n/g, '\n') // Replace %%n with new line
            // Wrap action text in clickable span
            .replace(/%%action (\w+)/g, '<span class="action" onclick="$1()">$1</span>');

        const text_div = document.createElement("div");
        text_div.classList.add("frame_text");

        // Preserve newlines
        text_div.innerHTML = text.replace(/\n/g, "<br>");

        frame_div.appendChild(text_div);
        inner_device.appendChild(frame_div);
    }
}

function demo()
{
    frame_object.type = "text_with_exit_button";
    //Use george macro rules for a demo
    frame_object.text_content = "1. Measure HR%%n2. Measure SpO2%%n3. Measure BP%%n4. %%action History";
    create_frame(frame_object);
}

function History()
{
    frame_object.type = "text_with_exit_button";
    frame_object.text_content = "Showing history...%%n%%n1. %%action ReturnToSender";
    create_frame(frame_object);
}

function ReturnToSender()
{
    demo();
}

demo();