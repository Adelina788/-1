
const chats_items = document.querySelector('.chats_items')

let active_chat = null

let chats = [
    {
        name: "Чат 1",
        messages: []
    },
    {
        name: "Чат 2",
        messages: []
    },
]


function render_chats() {
    chats_items.innerHTML = ""
    chats.map((chat) => {
        chats_items.insertAdjacentHTML('beforeend', `
            <div class="chats_item">
                    <div>${chat.name}</div>
                </div>
            `)
    })
}

render_chats()


function change_active_chat(index) {

}

function render_messages() {

}




