console.debug('adding event listener to card elements');
const roleSelectCardOwner = document.querySelector('div#role-select-card-owner');
const roleSelectCardPet = document.querySelector('div#role-select-card-pet');
const nextButton = document.querySelector('button#next');
let hasRoleSelected = null;

roleSelectCardOwner.addEventListener('click', (e) => {
    e.preventDefault();
    if (e.currentTarget.classList.contains('selected')) {
        e.currentTarget.classList.remove('selected');
        nextButton.style = "display: none;";
        hasRoleSelected = null;
    } else {
        e.currentTarget.classList.add('selected');
        roleSelectCardPet.classList.remove('selected');
        nextButton.style = "display: inline; animation: fadeIn 0.5s;";
        hasRoleSelected = 'owner';
    }
});

roleSelectCardPet.addEventListener('click', (e) => {
    e.preventDefault();
    if (e.currentTarget.classList.contains('selected')) {
        e.currentTarget.classList.remove('selected');
        nextButton.style = "display: none;";
        hasRoleSelected = null;
    } else {
        e.currentTarget.classList.add('selected');
        roleSelectCardOwner.classList.remove('selected');
        nextButton.style = "display: inline; animation: fadeIn 0.5s;";
        hasRoleSelected = 'pet';
    }
});

nextButton.addEventListener('click', async (e) => {
    e.preventDefault();
    if (!hasRoleSelected) return;
    const roleSelect = document.getElementById('roleSelect');
    nextButton.style = "display: none;";
    roleSelect.remove();
    if (hasRoleSelected === "owner") {
        const r = await fetch('/setup/owner', {
            method: 'PUT'
        });

        if (r.ok) {
            window.location.reload();
        }
    }
});