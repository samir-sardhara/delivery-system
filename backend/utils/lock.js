let locked = false;

async function acquire(){
    while(locked){
        await new Promise(r => setTimeout(r,5));
    }
    locked = true;
}

function release(){
    locked = false;
}

module.exports = {acquire,release};