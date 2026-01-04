function validateRegisterForm(){
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;

    if(!name || !email || !password){
        alert('Please fill in all fields');
        return false;
    }

    if(password.length < 6){
        alert('Password must be at least 6 characters');
        return false;
    }

    alert(`Registration successful!\nName: ${name}\nEmail: ${email}`);
    return true;
}

const rooms = {
    'single':{
        name:'Single Room',
        description:'Private room for one student.'
    },
    'shared':{
        name:'Shared Room',
        description:'Room shared between two students.'
    },
    'deluxe':{
        name:'Deluxe Room',
        description:'Spacious room with extra comfort.'
    }
};


window.onload = function(){
    const roomSelect = document.getElementById('room');
    if(roomSelect){
        const roomInfo = document.createElement('div');
        roomInfo.id = 'room-info';
        roomSelect.insertAdjacentElement('afterend', roomInfo);
    }
};

function showRoomInfo(selectedRoom){
    const roomInfo = document.getElementById('room-info');
    if(selectedRoom && rooms[selectedRoom]){
        const room = rooms[selectedRoom];
        roomInfo.innerHTML = `
            <h3>${room.name}</h3>
            <p>${room.description}</p>
        `;
    } else {
        roomInfo.innerHTML = '';
    }
}

function validateBookingDate(dateInput){
    const selectedDate = new Date(dateInput.value);
    const today = new Date();
    today.setHours(0,0,0,0);

    dateInput.setCustomValidity('');

    if(selectedDate < today){
        dateInput.setCustomValidity('You cannot select a past date');
        dateInput.reportValidity();
        dateInput.value = '';
    }
}

function updateRoleFields(selectElement){
    let roleFields = document.getElementById('role-specific-fields');

    if(!roleFields){
        roleFields = document.createElement('div');
        roleFields.id = 'role-specific-fields';
        selectElement.insertAdjacentElement('afterend', roleFields);
    }

    roleFields.innerHTML = '';

    if(selectElement.value === 'student'){
        roleFields.innerHTML = `
            <label for="student-id">Student ID:</label>
            <input type="text" id="student-id" required>
        `;
    } 
    else if(selectElement.value === 'staff'){
        roleFields.innerHTML = `
            <label for="staff-id">Staff ID:</label>
            <input type="text" id="staff-id" required>
        `;
    }
}
