
import pandas as pd
import psycopg2
from psycopg2.extras import execute_values
import os

DB_CONFIG = {
    "host": "ep-summer-surf-a1fvfom9-pooler.ap-southeast-1.aws.neon.tech",
    "database": "neondb",
    "user": "neondb_owner",
    "password": "npg_JXQR49LlPeUW",
    "sslmode": "require",
}

files = [
    r"C:\\Users\\kajal\Downloads\\all-india-villages-master-list-excel\dataset\\Rdir_2011_03_PUNJAB.xls",
    r"C:\\Users\\kajal\Downloads\\all-india-villages-master-list-excel\\dataset\\Rdir_2011_06_HARYANA.xls",
    r"C:\\Users\\kajal\Downloads\\all-india-villages-master-list-excel\\dataset\\Rdir_2011_08_RAJASTHAN.xls",
    r"C:\\Users\\kajal\Downloads\\all-india-villages-master-list-excel\\dataset\\Rdir_2011_27_MAHARASHTRA.xls",
    r"C:\\Users\\kajal\Downloads\\all-india-villages-master-list-excel\\dataset\\Rdir_2011_09_UTTAR_PRADESH.ods",
]

def get_connection():
    return psycopg2.connect(**DB_CONFIG)

def get_or_create_state(cur, state_name, state_map):
    key = state_name.upper()
    if key in state_map:
        return state_map[key]

    cur.execute('INSERT INTO "State" (name) VALUES (%s) RETURNING id', (state_name,))
    state_id = cur.fetchone()[0]
    state_map[key] = state_id
    return state_id

def get_or_create_district(cur, district_name, state_id, district_map):
    key = (district_name.upper(), state_id)
    if key in district_map:
        return district_map[key]

    cur.execute(
        'INSERT INTO "District" (name, "stateId") VALUES (%s, %s) RETURNING id',
        (district_name, state_id)
    )
    district_id = cur.fetchone()[0]
    district_map[key] = district_id
    return district_id

def get_or_create_subdistrict(cur, subdistrict_name, district_id, subdistrict_map):
    key = (subdistrict_name.upper(), district_id)
    if key in subdistrict_map:
        return subdistrict_map[key]

    cur.execute(
        'INSERT INTO "SubDistrict" (name, "districtId") VALUES (%s, %s) RETURNING id',
        (subdistrict_name, district_id)
    )
    subdistrict_id = cur.fetchone()[0]
    subdistrict_map[key] = subdistrict_id
    return subdistrict_id

print(f"Total selected files: {len(files)}")

for file_path in files:
    print(f"\nProcessing: {os.path.basename(file_path)}")

    conn = None
    cur = None

    try:
        conn = get_connection()
        cur = conn.cursor()

        state_map = {}
        district_map = {}
        subdistrict_map = {}

        cur.execute('SELECT id, name FROM "State"')
        for row in cur.fetchall():
            state_map[row[1].strip().upper()] = row[0]

        cur.execute('SELECT id, name, "stateId" FROM "District"')
        for row in cur.fetchall():
            district_map[(row[1].strip().upper(), row[2])] = row[0]

        cur.execute('SELECT id, name, "districtId" FROM "SubDistrict"')
        for row in cur.fetchall():
            subdistrict_map[(row[1].strip().upper(), row[2])] = row[0]

        if file_path.endswith(".ods"):
            df = pd.read_excel(file_path, engine="odf")
        else:
            df = pd.read_excel(file_path, engine="xlrd")

        df = df.drop_duplicates()
        df.columns = [str(col).strip() for col in df.columns]

        if "SUB-DISTRICT NAME" in df.columns:
            subdistrict_col = "SUB-DISTRICT NAME"
        elif "SUB-DISTRICT" in df.columns:
            subdistrict_col = "SUB-DISTRICT"
        else:
            raise ValueError("Sub-district column not found")

        village_rows = []
        batch_size = 500

        for i, row in df.iterrows():
            if i % 200 == 0:
                print(f"  Processed {i} rows...")

            state_name = str(row["STATE NAME"]).strip()
            district_name = str(row["DISTRICT NAME"]).strip()
            subdistrict_name = str(row[subdistrict_col]).strip()
            village_name = str(row["Area Name"]).strip()

            if state_name.lower() == "nan" or district_name.lower() == "nan" or subdistrict_name.lower() == "nan" or village_name.lower() == "nan":
                continue

            state_id = get_or_create_state(cur, state_name, state_map)
            district_id = get_or_create_district(cur, district_name, state_id, district_map)
            subdistrict_id = get_or_create_subdistrict(cur, subdistrict_name, district_id, subdistrict_map)

            village_rows.append((village_name, subdistrict_id))

            if len(village_rows) >= batch_size:
                execute_values(
                    cur,
                    'INSERT INTO "Village" (name, "subDistrictId") VALUES %s',
                    village_rows
                )
                conn.commit()
                print(f"  Inserted {len(village_rows)} villages")
                village_rows = []

        if village_rows:
            execute_values(
                cur,
                'INSERT INTO "Village" (name, "subDistrictId") VALUES %s',
                village_rows
            )
            conn.commit()
            print(f"  Inserted final {len(village_rows)} villages")

        print(f"Done: {os.path.basename(file_path)}")

    except Exception as e:
        print(f"Error in {os.path.basename(file_path)}: {e}")
        if conn and not conn.closed:
            conn.rollback()

    finally:
        if cur:
            cur.close()
        if conn and not conn.closed:
            conn.close()

print("\n✅ 5-state import completed.")