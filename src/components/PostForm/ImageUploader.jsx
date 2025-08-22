import React, { useState } from 'react'
import { toast } from 'react-toastify';

export default function ImageUploader() {

    const [showPreview, setShowPreview] = useState();
    const [img, setImg] = useState("");


    return (
        <div className="relative">
            <input
                onChange={handleInputChange}
                name="images"
                type="file"
                accept="image/*"
                className="sr-only hidden"
            />

            {showPreview &&
                <img
                    src={img}
                />
            }
        </div>
    )
}
