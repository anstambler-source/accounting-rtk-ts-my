import {useState} from "react";
import {useAppSelector} from "../../app/hooks.ts";
import {useFetchUserQuery, useUserUpdateMutation} from "../../features/api/accountApi.ts";

interface EditProfileProps {
    close: () => void;
}

const EditProfile = ({close}: EditProfileProps) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const token = useAppSelector(state => state.token)
    const [userUpdate] = useUserUpdateMutation();
    const {data} = useFetchUserQuery(token);

    const handleClickSave = async () => {
        try {
            const {error} = await userUpdate({user: {firstName: firstName ? firstName : data!.firstName, lastName: lastName ? lastName : data!.lastName}, token, login: data!.login})
            if (error) {
                console.error('edit profile error', error);
            }

            } catch (error) {
            console.error('unknown error', error);
        }
        close();
    }

    const handleClickClear = () => {
        setFirstName('');
        setLastName('');
    }

    return (
        <>
            <label>First name:
                <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    type="text"
                />
            </label>
            <label>Last name:
                <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    type="text"
                />
            </label>
            <button onClick={handleClickSave}>Save and close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    )
}

export default EditProfile;