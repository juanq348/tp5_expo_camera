const endpoint = "https://52ve8mm1q0ra.share.zrok.io";
const headers = {
    "skip_zrok_interstitial": "true"
};

async function uriToFormFile(uri, filename = "photo.jpg", mime="image/jpeg"){
    return{uri, name: filename, type: mime};
}

export async function registerFace({cuil, photoUri}){
    const form = new FormData();
    form.append("cuil", String(cuil || "").trim());
    form.append("image", await uriToFormFile(photoUri));

    const res = await fetch(`${endpoint}/register`,{
        method: "POST",
        headers: headers,
        body: form
    });

    const data = await res.json().catch(() =>({}));
    if (!res.ok){
        const msg = data?.message || data?.error || `Error ${res.status}`
        throw new Error(msg);
    }
    return data;
}

export async function recognizeFace({photoUri}){
    const form = new FormData();
    form.append("image", await uriToFormFile(photoUri));

    const res = await fetch(`${endpoint}/recognize`,{
        method:"POST",
        headers: headers,
        body: form
    });

    const data = await res.json().catch(() =>({}));
    if (!res.ok){
        const msg = data?.message || data?.error || `Error ${res.status}`
        throw new Error(msg);
    }
    return data;
}
