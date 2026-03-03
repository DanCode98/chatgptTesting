import pool from '../config/db.js';

export async function logAudit(actorUserId, action, metadata = null) {
  await pool.execute(
    `INSERT INTO audit_logs (actor_user_id, action, metadata_json)
     VALUES (?, ?, ?)` ,
    [actorUserId || null, action, metadata ? JSON.stringify(metadata) : null]
  );
}
