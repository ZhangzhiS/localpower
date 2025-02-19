use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Default, Debug)]
pub struct UserInfo {
    pub user_id: String,
    pub email: String,
    pub is_superuser: bool,
    pub invite_code: String,
}
