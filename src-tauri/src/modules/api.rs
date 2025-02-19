use crate::model::auth::UserInfo;
use reqwest::Error;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct LoginRequest {
    email: String,
    password: String,
}

// pub fn login(email: &str, password: &str) -> Result<UserInfo, Error> {
//     let client = reqwest::Client::new();
//     let login_request = LoginRequest {
//         email: email.to_string(),
//         password: password.to_string(),
//     };
// }
