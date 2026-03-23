import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser, updateClient } from "../../redux/action/user"; // ✅ add updateClient
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const EditModal = ({ open, setOpen }) => {
  /////////////////////////////////////// VARIABLES ///////////////////////////////////////
  const dispatch = useDispatch();
  const { currentEmployee, isFetching } = useSelector((state) => state.user);

  /////////////////////////////////////// STATES ///////////////////////////////////////
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  /////////////////////////////////////// USE EFFECT ///////////////////////////////////////
  useEffect(() => {
    setFormData(currentEmployee || {});
  }, [currentEmployee]);

  /////////////////////////////////////// HELPERS ///////////////////////////////////////
  const isClient = currentEmployee?.role === "client"; // ✅ detect type

  /////////////////////////////////////// FUNCTIONS ///////////////////////////////////////

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.phone) newErrors.phone = "Phone is required";

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    if (isClient) {
      dispatch(updateUser(currentEmployee._id, formData, formData?.role)); // ✅ client API
    } else {
      dispatch(updateUser(currentEmployee._id, formData, formData?.role)); // employee API
    }

    setOpen(false);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleClose = () => {
    setOpen(false);
  };

  /////////////////////////////////////// UI ///////////////////////////////////////
  return (
    <Dialog
      scroll="paper"
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth="sm"
      maxWidth="sm"
    >
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">
          {isClient ? "Edit Client" : "Edit Employee"}
        </div>
        <div className="cursor-pointer" onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </div>
      </DialogTitle>

      <DialogContent>
        <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
          <div className="text-xl flex items-center gap-2">
            <PiNotepad size={23} />
            <span>{isClient ? "Client Details" : "Employee Details"}</span>
          </div>

          <Divider />

          <table className="mt-4 w-full">
            <tbody>
              <tr>
                <td className="pb-4 text-lg">First Name</td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={formData?.firstName || ""}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />
                </td>
              </tr>

              <tr>
                <td className="pb-4 text-lg">Last Name</td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={formData?.lastName || ""}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />
                </td>
              </tr>

              <tr>
                <td className="pb-4 text-lg">User Name</td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={formData?.username || ""}
                    onChange={(e) => handleInputChange("username", e.target.value)}
                    error={!!errors.username}
                    helperText={errors.username}
                  />
                </td>
              </tr>

              <tr>
                <td className="pb-4 text-lg">Email</td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={formData?.email || ""}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                </td>
              </tr>

              <tr>
                <td className="pb-4 text-lg">Phone</td>
                <td className="pb-4">
                  <TextField
                    type="number"
                    size="small"
                    fullWidth
                    value={formData?.phone || ""}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    error={!!errors.phone}
                    helperText={errors.phone}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DialogContent>

      <DialogActions>
        <button
          onClick={handleClose}
          type="reset"
          className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin"
        >
          {isFetching ? "Submitting..." : "Submit"}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default EditModal;