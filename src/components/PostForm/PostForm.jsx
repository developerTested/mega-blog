import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Input from "../Input";
import Button from "../Button";
import Select from "../Select";
import postService from "../../appwrite/postService";
import RichEditor from "./RichEditor";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues, } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const [imagePreview, setImagePreview] = useState(null);

    const watchFile = watch('image');

    useEffect(() => {
        if (watchFile && watchFile[0]) {
            const file = watchFile[0];
            const previewUrl = URL.createObjectURL(file);
            setImagePreview(previewUrl);

            // Cleanup the URL object
            return () => URL.revokeObjectURL(previewUrl);
        }
    }, [watchFile]);

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {

        if (!userData) {

            toast.error("User is not logged in.")

            return false;
        }

        if (post) {
            const file = data.image[0] ? await postService.uploadFile(data.image[0]) : null;

            if (file) {
                postService.deleteFile(post.featuredImage);
            }

            const dbPost = await postService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined,
            });

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);


                toast.success("Post has been updated successfully!")
            }
        } else {
            const file = await postService.uploadFile(data.image[0]);

            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;
                const dbPost = await postService.createPost({ ...data, userId: userData.$id });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                    toast.success("Post has been created successfully!")
                }
            }
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RichEditor label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <div className="relative mb-4">
                    <Input
                        label="Featured Image :"
                        type="file"
                        className="mb-4"
                        accept="image/png, image/jpg, image/jpeg, image/gif"
                        {...register("image", { required: !post })}
                    />

                    {imagePreview &&
                        <div className="relative">
                            <p>
                                Image Preview:
                            </p>
                            <img
                                src={imagePreview}
                            />
                        </div>
                    }
                </div>
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={postService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}
